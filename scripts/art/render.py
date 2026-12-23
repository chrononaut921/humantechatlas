#!/usr/bin/env python3
"""Render scripts/art/*.svg to site/assets/*.webp (1000 x 500) with a light print grain."""
import pathlib
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).resolve().parent
out = here.parents[1] / 'site' / 'assets'
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page(viewport={'width': 1000, 'height': 500})
    for svg in sorted(here.glob('*.svg')):
        pg.set_content('<style>body{margin:0}svg{display:block}</style>' + svg.read_text(encoding='utf-8'))
        shot = here / 'tmp.png'
        pg.screenshot(path=str(shot))
        im = np.asarray(Image.open(shot).convert('RGB')).astype('int16')
        shot.unlink()
        grain = np.random.default_rng(7).normal(0, 4.5, im.shape[:2])[..., None]
        Image.fromarray((im + grain).clip(0, 255).astype('uint8')).save(out / (svg.stem + '.webp'), quality=86)
        print(svg.stem)
    b.close()
