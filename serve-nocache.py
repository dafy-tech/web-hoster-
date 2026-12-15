"""Fast HTTP/1.1 + Gzip + Smart Caching local preview server for WebHoster.co.id (2026-11-03).

- HTML & JSON: Cache-Control: no-cache + ETag/304 (always fresh after edits!)
- Versioned (?v=...) & hashed (/_next/static/) CSS/JS/Fonts/Images: immutable cache (0ms RAM hit on tab switches!)
"""
import gzip
import http.server
import mimetypes
import pathlib
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent / "2026-11-03"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000

COMPRESSIBLE_EXTS = {
    ".html", ".htm", ".css", ".js", ".json", ".svg", ".txt", ".xml", ".webmanifest"
}
IMMUTABLE_EXTS = {
    ".webp", ".png", ".jpg", ".jpeg", ".ico", ".svg", ".woff2", ".avif"
}
MIME_OVERRIDES = {
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".html": "text/html; charset=utf-8",
}

_GZIP_CACHE: dict[tuple[str, float], bytes] = {}


class FastNoCacheHandler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def handle(self):
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, TimeoutError):
            pass

    def log_message(self, fmt, *args):
        pass

    def _resolve_file(self) -> pathlib.Path | None:
        raw_path = urllib.parse.unquote(self.path.split("?", 1)[0])
        rel = raw_path.lstrip("/")
        target = (ROOT / rel).resolve()
        try:
            target.relative_to(ROOT.resolve())
        except ValueError:
            return None
        if target.is_dir():
            idx = target / "index.html"
            return idx if idx.is_file() else None
        if target.is_file():
            return target
        html_alt = target.with_suffix(".html")
        if html_alt.is_file():
            return html_alt
        return None

    def _serve(self, head_only: bool) -> None:
        fp = self._resolve_file()
        if not fp:
            not_found = ROOT / "404.html"
            body = not_found.read_bytes() if not_found.is_file() else b"404 Not Found"
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if not head_only:
                self.wfile.write(body)
            return

        ext = fp.suffix.lower()
        ctype = MIME_OVERRIDES.get(ext) or mimetypes.guess_type(str(fp))[0] or "application/octet-stream"
        accept_enc = self.headers.get("Accept-Encoding", "")
        use_gzip = ("gzip" in accept_enc) and (ext in COMPRESSIBLE_EXTS)

        stat = fp.stat()
        etag = f'W/"{stat.st_size}-{int(stat.st_mtime_ns)}"'
        is_versioned = ("?v=" in self.path) or ("/_next/static/" in self.path)
        is_immutable = (ext in IMMUTABLE_EXTS) or (is_versioned and ext in (".css", ".js"))
        cache_hdr = "public, max-age=31536000, immutable" if is_immutable else "no-cache, must-revalidate"

        if self.headers.get("If-None-Match") == etag:
            self.send_response(304)
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", cache_hdr)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        cache_key = (str(fp), stat.st_mtime)
        if use_gzip:
            payload = _GZIP_CACHE.get(cache_key)
            if payload is None:
                payload = gzip.compress(fp.read_bytes(), compresslevel=6)
                if len(_GZIP_CACHE) > 256:
                    _GZIP_CACHE.clear()
                _GZIP_CACHE[cache_key] = payload
        else:
            payload = fp.read_bytes()

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("ETag", etag)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", cache_hdr)
        self.end_headers()
        if not head_only:
            try:
                self.wfile.write(payload)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass

    def do_GET(self):
        self._serve(head_only=False)

    def do_HEAD(self):
        self._serve(head_only=True)


if __name__ == "__main__":
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), FastNoCacheHandler)
    print(f"WebHoster FAST server (HTTP/1.1 + Gzip + Smart Cache) running at http://localhost:{PORT}")
    print("Tekan Ctrl+C untuk berhenti.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()
