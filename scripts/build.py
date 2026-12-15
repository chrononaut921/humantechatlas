#!/usr/bin/env python3
"""Assemble the site from site/_top.html + site/pages/* (in ORDER) + site/_bottom.html.
Outputs:
  dist/index.html                       (uses fonts/ folder; for publishing)
  dist/Human Technology Atlas.html      (single offline file, fonts embedded)
"""
import re, base64, shutil, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
site, dist = root/'site', root/'dist'
dist.mkdir(exist_ok=True)
order = [l.strip() for l in (site/'pages'/'ORDER').read_text().splitlines() if l.strip()]
html = (site/'_top.html').read_text() + ''.join((site/'pages'/f'{n}.html').read_text() for n in order) + (site/'_bottom.html').read_text()
(dist/'index.html').write_text(html)
shutil.copytree(site/'fonts', dist/'fonts', dirs_exist_ok=True)
emb = re.sub(r"url\(['\"]?fonts/([^'\")]+)['\"]?\)",
             lambda m: "url(data:font/woff2;base64,%s)" % base64.b64encode((site/'fonts'/m.group(1)).read_bytes()).decode(), html)
(dist/'Human Technology Atlas.html').write_text(emb)
print(f"built {len(order)} pages -> dist/index.html and dist/Human Technology Atlas.html")
