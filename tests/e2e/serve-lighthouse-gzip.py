"""Local-only gzip test server; never used by the deployed academy."""
import gzip
import io
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        filename = Path(self.translate_path(self.path))
        if filename.is_dir() and urlsplit(self.path).path.endswith("/"):
            filename = filename / "index.html"
        kind = self.guess_type(str(filename))
        accepted = self.headers.get("Accept-Encoding", "").lower()
        if not filename.is_file() or "gzip" not in accepted or not (
            kind.startswith("text/") or kind in ("application/javascript", "application/json", "image/svg+xml")
        ):
            return super().send_head()
        try:
            data = gzip.compress(filename.read_bytes(), compresslevel=6, mtime=0)
        except OSError:
            self.send_error(404)
            return None
        self.send_response(200)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Encoding", "gzip")
        self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        return io.BytesIO(data)

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8766
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
