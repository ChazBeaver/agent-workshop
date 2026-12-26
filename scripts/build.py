#!/usr/bin/env python3
"""Build or verify the self-contained Agent Workshop page with Python 3.9+."""

import argparse
import base64
import json
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]

# The app uses a shared classic script. Keep initialization last and preserve
# cascade order. New files only enter the page through these lists or the
# download manifest, so local work and generated state stay out of the build.
SCRIPTS = """
    ui lessons state lab-setup project-files incident-lessons
    team-strategies rehearsal team-designer team-simulation controller-labs
    team-exports team-events workplace specialists patterns evaluations
    task-board engineering-events local-queue curriculum navigation kit-browser
    basics personal-team personal-workflow task-routing workflow-reference project-setup
    delivery learner-projects factory experience learning progress render downloads main
""".split()
STYLES = """
    base team-strategies rehearsal team-designer workplace progress engineering
    local-queue project-setup delivery learner-projects navigation basics
    personal-team personal-workflow task-routing factory
""".split()


def check_name(name):
    """Only relative, slash-separated file names, including inside ZIPs."""
    if not isinstance(name, str) or not all(
        re.fullmatch(r"[a-zA-Z0-9_.-]+", part) and part not in (".", "..")
        for part in name.split("/")
    ):
        raise ValueError(f"Unsafe path {name!r}")


def local_path(name):
    check_name(name)
    path = ROOT
    for part in name.split("/"):
        path = path / part
        if path.is_symlink():
            raise ValueError(f"Refusing symlink in {name}")
    return path


def read(name):
    # Universal newlines make the result independent of checkout line endings.
    return local_path(name).read_text(encoding="utf-8")


def download_text(name):
    check_name(name)
    if not name.startswith(("examples/", "starter-kits/")):
        raise ValueError(f"Unexpected download source {name!r}")
    return read(name)


def payload(source):
    """Maps preserve archive filenames. Single JSON sources become JS data."""
    if isinstance(source, dict):
        files = {}
        for target, name in source.items():
            check_name(target)
            files[target] = download_text(name)
        return files
    text = download_text(source)
    return json.loads(text) if source.endswith(".json") else text


def scripts():
    manifest = json.loads(read("src/downloads.json"))
    if not isinstance(manifest, dict):
        raise ValueError("Expected an object in src/downloads.json")

    def embed(match):
        name = match[1]
        if name not in manifest:
            raise ValueError(f"Missing or repeated embed {name!r}")
        value = payload(manifest.pop(name))
        literal = json.dumps(value, ensure_ascii=False, allow_nan=False)
        # HTML parsing happens before JS parsing, even inside a quoted string.
        return re.sub(r"<(?=[/!]|script)", lambda _: r"\u003c", literal, flags=re.I)

    # Embed the notice as readable text in the standalone page and reuse it in ZIPs.
    notice = read("LICENSE")
    if any(marker in notice for marker in ("\\", "`", "${", "/* embed")):
        raise ValueError("Unexpected template literal delimiter in LICENSE")
    code = "const workshopLicense = `" + notice + "`;\n"
    code += "const originals = /* embed originals */ null;\n"
    code += read("src/app/scene.js") + "\n"
    code += "".join(read(f"src/app/{name}.js") for name in SCRIPTS)
    code = re.sub(r"/\* embed (\w+) \*/ null", embed, code)
    if manifest:
        raise ValueError(f"Unused download entries: {', '.join(manifest)}")
    if re.search(r"</script|<!--", code, re.I):
        raise ValueError("Escape HTML script delimiters in JavaScript source")
    return code


def substitute(template, values):
    """Replace each slot exactly once, without interpreting inserted data."""
    for slot in values:
        if template.count(slot) != 1:
            raise ValueError(f"Expected one {slot} placeholder")
    pattern = "|".join(map(re.escape, values))
    return re.sub(pattern, lambda match: values[match[0]], template)


def build():
    css = "".join(read(f"src/styles/{name}.css") for name in STYLES)
    fonts = {}
    for family in ("Sans", "Mono"):
        data = local_path(f"assets/fonts/Adwaita{family}-Regular.woff2").read_bytes()
        fonts[f"FONT_{family.upper()}"] = base64.b64encode(data).decode("ascii")
    notice = read("assets/fonts/OFL.txt")
    if re.search(r"</style", css, re.I) or re.search(r"--!?>", notice):
        raise ValueError("Unexpected HTML delimiter in stylesheet or font notice")
    return substitute(read("src/index.html"), {
        "/*CSS*/": substitute(css, fonts),
        "FONT_LICENSE": notice,
        "/*JS*/": scripts(),
    }).encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true",
                        help="fail if index.html is missing or stale, without writing")
    args = parser.parse_args()
    try:
        page = build()
        output = local_path("index.html")
        if args.check:
            if not output.is_file() or output.read_bytes() != page:
                sys.exit("index.html is missing or stale. Run python3 scripts/build.py")
            print("index.html is up to date")
        else:
            output.write_bytes(page)
            print(f"Built index.html ({len(page):,} bytes)")
    except (OSError, ValueError) as error:
        sys.exit(f"Build failed: {error}")


if __name__ == "__main__":
    main()
