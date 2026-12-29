"""Takes the two pictures of the town that show before three.js has loaded: public/town/town-night.webp and town-day.webp,
and one with the lights on for the share image: assets/town-lit.webp.

bun build app/components/town/scene.ts --target=browser --outfile=/tmp/sprites/scene.js && python3 scripts/sprites/picture.py
"""
import base64, io, os
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = os.path.join(os.path.dirname(__file__), "../../public")
W, H = 1410, 1020  # 47:34, like .town-picture in globals.css
JS = open("/tmp/sprites/scene.js").read()
SHOOT = """async ([dark, on]) => {
  const { createTown } = await import("/scene.js");
  const canvas = document.createElement("canvas");
  const town = createTown(canvas, { still: true });
  town.resize(%d, %d, 0.5);
  town.theme(dark);
  if (on) town.power(true); // draws the lit town at once, because it stands still
  return canvas.toDataURL("image/png");
}""" % (W, H)

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
    page = browser.new_page()
    page.on("pageerror", lambda e: print("error", str(e)[:300]))
    page.route("**/scene.js", lambda r: r.fulfill(body=JS, content_type="text/javascript"))
    page.route("http://town.test/", lambda r: r.fulfill(body="<p>town</p>", content_type="text/html"))
    page.goto("http://town.test/")
    for name, dark, on in (("town/town-night", True, False), ("town/town-day", False, False), ("../assets/town-lit", True, True)):
        data = page.evaluate(SHOOT, [dark, on])
        Image.open(io.BytesIO(base64.b64decode(data.split(",")[1]))).save(f"{OUT}/{name}.webp", quality=80, method=6)
        print(name, os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB")
    browser.close()
