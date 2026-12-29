"""Renders every paper object to public/town/<name>.webp.

bun build scripts/sprites/sprites.ts --target=browser --outfile=/tmp/sprites/sprites.js && python3 scripts/sprites/render.py [name …]
Needs: pip install playwright pillow
"""
import base64, io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = os.path.join(os.path.dirname(__file__), "../../public/town")
W, H = 720, 640
JS = open("/tmp/sprites/sprites.js").read()

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
    page = browser.new_page()
    page.on("pageerror", lambda e: print("error", str(e)[:300]))
    page.route("**/sprites.js", lambda r: r.fulfill(body=JS, content_type="text/javascript"))
    page.route("http://sprites.test/", lambda r: r.fulfill(body='<script type=module>import * as s from "/sprites.js"; window.s = s</script>', content_type="text/html"))
    page.goto("http://sprites.test/")
    page.wait_for_function("window.s")
    for name in sys.argv[1:] or page.evaluate("Object.keys(s.OBJECTS)"):
        data = page.evaluate("([n, w, h]) => { const c = document.createElement('canvas'); s.draw(n, c, w, h); return c.toDataURL('image/png') }", [name, W * 2, H * 2])
        image = Image.open(io.BytesIO(base64.b64decode(data.split(",")[1]))).resize((W, H), Image.LANCZOS)
        image.save(f"{OUT}/{name}.webp", quality=86, method=6)
        print(name, os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB")
    browser.close()
