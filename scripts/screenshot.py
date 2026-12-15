#!/usr/bin/env python3
"""Screenshot pages on phone and desktop and report JavaScript errors.
Usage: python3 scripts/screenshot.py [route ...]   e.g. scrolling stop
Needs: pip install playwright && playwright install chromium
"""
import sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
routes = sys.argv[1:] or ['home', 'scroll', 'scrolling', 'stop']
out = root/'dist'/'shots'; out.mkdir(parents=True, exist_ok=True)
url = (root/'dist'/'index.html').as_uri()
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, w in [('phone', 390), ('desktop', 1280)]:
        pg = b.new_page(viewport={'width': w, 'height': 900}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        for r in routes:
            pg.goto(f'{url}#{r}'); pg.wait_for_timeout(600)
            pg.screenshot(path=str(out/f'{r}-{name}.png'), full_page=True)
        print(name, 'errors:', errs or 'none')
    b.close()
print('screenshots in', out)
