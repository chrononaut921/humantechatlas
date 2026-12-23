#!/usr/bin/env python3
"""Build the Cloudflare Pages directory and a self-contained offline copy."""
import base64
import hashlib
import json
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
ASSETS = SITE / 'assets'
PAGES = SITE / 'pages'
DIST = ROOT / 'dist'


def data_uri(path):
    mime = {'.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2'}[path.suffix]
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def offline_page(html):
    html = re.sub(r"""url\(['"]?fonts/([^'")]+)['"]?\)""",
                  lambda m: 'url(' + data_uri(SITE / 'fonts' / m[1]) + ')', html)
    for css in ASSETS.glob('*.css'):
        tag = f'<link rel="stylesheet" href="{css.name}">'
        html = html.replace(tag, '<style>' + css.read_text(encoding='utf-8') + '</style>')
    # Both scripts construct image paths at runtime. Embed each illustration once.
    images = {p.name: data_uri(p) for p in sorted(ASSETS.iterdir())
              if p.suffix in {'.webp', '.png'} and p.name != 'identity.png'}
    script = (ASSETS / 'discover.js').read_text(encoding='utf-8')
    inline = '<script>const offlineImages=' + json.dumps(images) + ';\n' + script + '</script>'
    html = html.replace('<script src="discover.js"></script>', inline)
    html = re.sub(r"""src="'\+([\w.]+)\+'\.webp""" + '"',
                  lambda m: """src="'+offlineImages[""" + m[1] + """ + '.webp']+'\"""", html)
    # Page files may name an illustration directly.
    html = re.sub(r'src="([\w.-]+\.webp)"', lambda m: 'src="' + images[m[1]] + '"', html)
    html = html.replace("""src="m'+i+'.png""", """src="'+offlineImages['m'+i+'.png']+'""")
    if re.search(r'<(?:script[^>]* src|link[^>]* href)=|url\(fonts/|<img[^>]*src="(?!\x27\+offlineImages|data:)', html):
        raise ValueError('Unresolved resource in offline output')
    return html


def versioned(text, version):
    # A new version number per release, so caches never serve an old or missing file.
    text = re.sub(r'(src="[^"<>]*\.(?:webp|png))"', r'\1?v=' + version + '"', text)
    return re.sub(r'((?:src|href)="(?:atlas|discover)\.(?:css|js))"', r'\1?v=' + version + '"', text)


def main():
    order = [s.strip() for s in (PAGES / 'ORDER').read_text().splitlines() if s.strip()]
    if len(set(order)) != len(order):
        raise ValueError('Duplicate page in ORDER')
    parts = [SITE / '_top.html', *(PAGES / (s + '.html') for s in order), SITE / '_bottom.html']
    html = ''.join(p.read_text(encoding='utf-8') for p in parts)
    offline = offline_page(html)
    DIST.mkdir(exist_ok=True)
    shutil.copytree(SITE / 'fonts', DIST / 'fonts', dirs_exist_ok=True)
    for asset in ASSETS.iterdir():
        if asset.is_file() and asset.suffix in {'.webp', '.png', '.js', '.css'}:
            shutil.copyfile(asset, DIST / asset.name)
    digest = hashlib.sha256(html.encode('utf-8'))
    for asset in sorted(ASSETS.iterdir()):
        if asset.is_file() and not asset.name.startswith('.'):
            digest.update(asset.read_bytes())
    version = digest.hexdigest()[:8]
    script = (ASSETS / 'discover.js').read_text(encoding='utf-8')
    (DIST / 'discover.js').write_text(versioned(script, version), encoding='utf-8')
    (DIST / 'index.html').write_text(versioned(html, version), encoding='utf-8')
    (DIST / 'Human Tech Atlas.html').write_text(offline, encoding='utf-8')
    print(f'Built {len(order)} page sections plus interactive views, web and offline.')


if __name__ == '__main__':
    main()
