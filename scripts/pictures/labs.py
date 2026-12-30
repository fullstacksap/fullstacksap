"""Takes a picture of each lab machine for its tile: public/town/lab-<slug>.webp. Needs the site running: python3 scripts/sprites/labs.py http://localhost:3000"""
import io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = os.path.join(os.path.dirname(__file__), "../../public/town")
CLEAR = "*{background:transparent!important;border-color:transparent!important} header,nav,nextjs-portal{display:none!important} button{visibility:hidden!important}"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 1000}, device_scale_factor=1.5)
    for slug in ("iflow", "btp-landscape"):
        page.goto(f"{sys.argv[1]}/labs/{slug}")
        page.add_style_tag(content=CLEAR)
        svg = page.locator("figure.anatomy svg[viewBox]").last
        svg.scroll_into_view_if_needed()
        page.wait_for_timeout(5200)
        image = Image.open(io.BytesIO(svg.screenshot(omit_background=True)))
        image = image.crop(image.getbbox())
        image.save(f"{OUT}/lab-{slug}.webp", quality=84, method=6)
        print(slug, image.size, os.path.getsize(f"{OUT}/lab-{slug}.webp") // 1024, "KB")
    browser.close()
