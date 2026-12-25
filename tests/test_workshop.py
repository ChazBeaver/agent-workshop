"""Offline checks for the portable page, source manifest and training kits."""
import base64
import importlib.util
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]


def module_at(name, relative):
    spec = importlib.util.spec_from_file_location(name, ROOT / relative)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


builder = module_at("builder", "scripts/build.py")


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.external = []

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)
        if any(name in ("src", "href", "srcset", "action", "poster") for name, _ in attrs):
            self.external.append(tag)


class PortablePage(unittest.TestCase):
    def test_current_build_and_embedded_fonts(self):
        html = builder.build()
        self.assertEqual(html, (ROOT / "index.html").read_bytes(),
                         "Rebuild with python3 scripts/build.py")
        page = Page()
        page.feed(html.decode("utf-8"))
        page.close()
        self.assertEqual(page.tags.count("script"), 1)
        self.assertEqual(page.tags.count("style"), 1)
        self.assertEqual(page.external, [])
        assets = re.findall(rb"url\(([^)]+)\)", html.split(b"</style>")[0])
        self.assertEqual(len(assets), 2)
        fonts = ROOT / "assets/fonts"
        for family in ("Sans", "Mono"):
            font = (fonts / f"Adwaita{family}-Regular.woff2").read_bytes()
            self.assertIn(b"data:font/woff2;base64," + base64.b64encode(font), assets)
        self.assertIn(builder.read("assets/fonts/OFL.txt").encode(), html)
        self.assertIn(builder.read("LICENSE").encode(), html)

    def test_retired_example_stays_out_of_the_workshop(self):
        retired = 'kar' + 'penter'
        for folder in ('src', 'examples', 'starter-kits'):
            for path in (ROOT / folder).rglob('*'):
                if path.is_file() and not {'.local', '__pycache__'}.intersection(path.parts):
                    self.assertNotIn(retired, path.read_text(encoding='utf-8').lower(), str(path))
        self.assertNotIn(retired, builder.build().decode('utf-8').lower())

    def test_manifest_and_profiles(self):
        manifest = json.loads(builder.read("src/downloads.json"))
        desk = builder.payload(manifest["studentFiles"])
        projects = {Path(name).stem: json.loads(data)
                    for name, data in desk.items() if name.startswith("projects/")}
        self.assertEqual(set(projects), {"agentdots", "appdots", "catalog", "study-notes"})
        for name, profile in projects.items():
            self.assertEqual(profile["project"], name)
            self.assertEqual(profile["repository"], "~/projects/" + name)
        self.assertEqual(projects["study-notes"]["git_provider"], "none")
        self.assertEqual(desk[".gitignore"], builder.read("starter-kits/review-desk/gitignore.txt"))
        self.assertTrue({"/inbox/", "/lesson.json"}.issubset(desk[".gitignore"].splitlines()))
        starter = builder.payload(manifest["originals"])
        self.assertIn(".agents/skills/investigate-eks/SKILL.md", starter)
        self.assertEqual(sum(n.startswith(".codex/agents/") for n in starter), 5)
        self.assertFalse((ROOT / "examples/platform-engineering/.agents").exists())

    def test_download_paths_are_confined(self):
        for unsafe in ("../outside", "projects/../data", "/absolute", "C:/path", r"a\b", "a//b"):
            with self.subTest(path=unsafe), self.assertRaises(ValueError):
                builder.check_name(unsafe)
        with self.assertRaises(ValueError):
            builder.download_text("src/index.html")

    def test_no_automatic_inclusion_of_new_files(self):
        expected = builder.build()
        with tempfile.TemporaryDirectory() as folder:
            scratch = Path(folder)
            shutil.copyfile(ROOT / "LICENSE", scratch / "LICENSE")
            for name in ("src", "examples", "starter-kits", "assets"):
                shutil.copytree(ROOT / name, scratch / name, symlinks=True,
                                ignore=shutil.ignore_patterns(".local", "__pycache__", "*.sqlite*"))
            (scratch / "src/app/unlisted.js").write_text("unexpected", encoding="utf-8")
            (scratch / "starter-kits/review-desk/journal.md").write_text("private", encoding="utf-8")
            with patch.object(builder, "ROOT", scratch):
                self.assertEqual(builder.build(), expected)

    def test_unsafe_embed_is_escaped(self):
        real = builder.payload

        def with_markup(source):
            result = real(source)
            if isinstance(result, dict) and "lab.py" in result:
                result["lab.py"] += "\n# </ScRiPt><!--"
            return result

        with patch.object(builder, "payload", with_markup):
            script = builder.scripts()
            self.assertIn(r"\u003c/ScRiPt>\u003c!--", script)


class Exercises(unittest.TestCase):
    def execute(self, script, *args, text="", status=0):
        result = subprocess.run(
            [sys.executable, "-B", "-X", "utf8", str(script), *args],
            text=True, encoding="utf-8", input=text, capture_output=True, timeout=15,
            cwd=script.parent,
        )
        self.assertEqual(result.returncode, status, result.stdout + result.stderr)
        return result.stdout

    def test_student_exercises_and_solution_in_scratch(self):
        with tempfile.TemporaryDirectory() as folder:
            kit = ROOT / "starter-kits/review-desk"
            script = Path(folder) / "practice.py"
            shutil.copyfile(kit / "practice.py", script)
            target = script.with_name("starter.py")
            shutil.copyfile(kit / "starter.py", target)
            self.assertEqual(self.execute(script, status=1).count("○"), 3)
            shutil.copyfile(kit / "reference.py", target)
            self.assertIn("All three pass", self.execute(script))

    def test_scripted_lab_waits_for_approval(self):
        lab = ROOT / "examples/platform-engineering/lab.py"
        self.assertIn("Stopped before collecting", self.execute(lab, text="no\n"))
        self.assertIn("READY FOR HUMAN REVIEW", self.execute(lab, text="go\n"))

    def test_error_output_stays_local(self):
        lab = module_at("lab", "examples/platform-engineering/lab.py")
        failed = subprocess.CompletedProcess([], 1, stdout="", stderr="example private diagnostic")
        with patch.object(lab.subprocess, "run", return_value=failed):
            with self.assertRaises(ValueError) as caught:
                lab.codex("Sample only", {})
        self.assertNotIn(failed.stderr, str(caught.exception))

    def test_rehearsal_blocks_incomplete_reviews(self):
        script = ROOT / "examples/rehearsal/replay.py"
        self.assertIn("READY", self.execute(script, text="go\n"))
        for flag in ("--missing-review", "--stale-review"):
            with self.subTest(flag=flag):
                self.assertIn("BLOCKED", self.execute(script, flag, text="go\n", status=2))
