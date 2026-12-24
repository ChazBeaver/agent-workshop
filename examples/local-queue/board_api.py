"""Optional local Kanboard exercise. Run against a private sandbox project only."""
import argparse
import base64
import getpass
import http.client
import json

HOST = "127.0.0.1"
PORT = 8080


def client(username, token):
    auth = base64.b64encode(f"{username}:{token}".encode()).decode("ascii")

    def rpc(method, **params):
        if method not in {"getColumns", "getAllTasks", "moveTaskPosition"}:
            raise ValueError("Unexpected method")
        payload = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params})
        conn = http.client.HTTPConnection(HOST, PORT, timeout=5)
        try:
            conn.request("POST", "/jsonrpc.php", payload,
                         {"Content-Type": "application/json", "Authorization": "Basic " + auth})
            resp = conn.getresponse()
            if resp.status != 200:
                raise ValueError(f"HTTP {resp.status}")
            obj = json.loads(resp.read())
            if obj.get("id") != 1 or obj.get("error") or "result" not in obj:
                raise ValueError("Kanboard rejected the request or returned an invalid response")
            return obj["result"]
        finally:
            conn.close()

    return rpc


def inspect(rpc, project):
    columns = rpc("getColumns", project_id=project)
    tasks = rpc("getAllTasks", project_id=project, status_id=1)
    if not isinstance(columns, list) or not isinstance(tasks, list):
        raise ValueError("Unexpected result")
    return {int(c["id"]): c["title"] for c in columns}, [
        t for t in tasks if int(t["project_id"]) == project]


def promote(rpc, project, task, confirm):
    columns, tasks = inspect(rpc, project)
    ready = [k for k, title in columns.items() if title == "Ready"]
    item = next((t for t in tasks if int(t["id"]) == task), None)
    if not item or len(ready) != 1 or columns.get(int(item["column_id"])) != "Backlog":
        raise ValueError("Need one Ready column and an active card in Backlog")
    prompt = f"move {project}/{task} to Ready"
    if confirm(f"{item['title']!r}\nType {prompt} to update this local practice card: ") != prompt:
        return "Cancelled"
    current_cols, current = inspect(rpc, project)
    if current_cols != columns or item not in current:
        raise ValueError("Card or columns changed. Review again.")
    if rpc("moveTaskPosition", project_id=project, task_id=task, column_id=ready[0],
           swimlane_id=int(item["swimlane_id"]), position=1) is not True:
        raise ValueError("Move unconfirmed")
    return "Move acknowledged. List cards to verify. No worker started."


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=int, help="Your local sandbox project ID")
    parser.add_argument("--move", type=int, help="Explicitly confirm Backlog to Ready for one card ID")
    args = parser.parse_args()
    user = input("Restricted Kanboard username: ").strip()
    rpc = client(user, getpass.getpass("Personal API token (never stored): "))
    try:
        if args.move is None:
            columns, tasks = inspect(rpc, args.project)
            for task in tasks:
                print(int(task["id"]), repr(columns[int(task["column_id"])]), repr(task["title"]))
        else:
            print(promote(rpc, args.project, args.move, input))
    except (ValueError, KeyError, TypeError, OSError, http.client.HTTPException) as error:
        raise SystemExit(f"Stopped ({error}). Check the board before retrying any write.")

