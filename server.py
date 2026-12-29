"""Runs the course on this PC only and keeps the learning record in progress.json (one backup per day)."""
import json, os, subprocess, sys, time, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8790
FILE, BACK = HERE / "progress.json", HERE / "progress-backup"
HOSTS = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}


def size(d):
    return sum(len(d.get(k) or ()) for k in ("events", "cards", "ans", "texts"))


class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(HERE), **k)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def reply(self, code, data=b"{}"):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.headers.get("Host") not in HOSTS:
            return self.reply(403)
        if self.path == "/progress":
            return self.reply(200, FILE.read_bytes() if FILE.exists() else b"{}")
        super().do_GET()

    def do_POST(self):
        origin = (self.headers.get("Origin") or "").replace("http://", "")
        if self.path != "/progress" or self.headers.get("Host") not in HOSTS or origin not in HOSTS:
            return self.reply(403)
        n = int(self.headers.get("Content-Length") or 0)
        if not 0 < n < 5_000_000:
            return self.reply(413)
        try:
            data = json.loads(self.rfile.read(n))
            assert isinstance(data, dict) and "day" in data
        except Exception:
            return self.reply(400)
        if FILE.exists():
            BACK.mkdir(exist_ok=True)
            b = BACK / time.strftime("progress-%Y-%m-%d.json")
            if not b.exists():
                b.write_bytes(FILE.read_bytes())
            try:   # a record with less in it than before: keep the old one as well
                if size(json.loads(FILE.read_text(encoding="utf-8"))) > size(data):
                    (BACK / time.strftime("progress-%Y-%m-%d-%H%M%S-before.json")).write_bytes(FILE.read_bytes())
            except ValueError:
                (BACK / time.strftime("progress-%Y-%m-%d-%H%M%S-damaged.json")).write_bytes(FILE.read_bytes())
        tmp = FILE.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, FILE)
        self.reply(200)

    def log_message(self, *a):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 128   # the page asks for many files at once; with the normal 5 some were refused and the page stayed empty
    allow_reuse_address = False   # on Windows two windows could otherwise share the port


def start():
    try:
        return Server(("127.0.0.1", PORT), H)
    except OSError:
        pass
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/progress", timeout=3):
            print("The course is already running in another window. You can close this one.")
            sys.exit(0)
    except OSError:
        pass
    # A window of the first version, which can't save to the file: close exactly that one.
    subprocess.run(["powershell", "-NoProfile", "-Command", f"Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | Where-Object {{ $_.CommandLine -match 'http\\.server {PORT} --bind 127' }} | ForEach-Object {{ Stop-Process -Id $_.ProcessId -Force }}"])
    time.sleep(1)
    return Server(("127.0.0.1", PORT), H)


server = start()
print("German Crash Course is running. Keep this window open while you study.")
server.serve_forever()
