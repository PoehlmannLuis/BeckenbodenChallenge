import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


class SiteAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in {"href", "src"} and value:
                url = urlsplit(value)
                if not url.scheme and not url.netloc and url.path:
                    self.paths.add(url.path)


site = SiteAssets()
site.feed(Path("index.html").read_text(encoding="utf-8"))
manifest = json.loads(Path("manifest.webmanifest").read_text(encoding="utf-8"))
site.paths.add(manifest["start_url"])
site.paths.update(icon["src"] for icon in manifest["icons"])

worker = Path("sw.js").read_text(encoding="utf-8")
assets = re.search(r"const ASSETS = (\[.*?\]);", worker, re.S)
if not assets:
    raise SystemExit("Service worker precache list is missing.")

site.paths.update(re.findall(r'"([^"]+)"', assets[1]))
missing = sorted(path for path in site.paths if path.startswith("/") or not Path(path).exists())
if missing:
    raise SystemExit("Missing or non-relative Pages assets: " + ", ".join(missing))
