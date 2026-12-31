#!/usr/bin/env python3
"""Makes the smaller pictures phones get. Needs Pillow. Run after changing the originals:
  python3 tools/build-phone-pictures.py
"""
from pathlib import Path
from PIL import Image
img = Path(__file__).resolve().parent.parent / 'img'
out = img / 'phone'
out.mkdir(exist_ok=True)

# The opening picture. Phones crop it to 73% across (see .hero>img in style.css), and
# cutting around that same point keeps the crop where it was. 1064 of 941 is the widest
# shape the picture takes on screens up to 500 pixels.
hero = Image.open(img / 'hero.webp').convert('RGB')
left = round((hero.width - 1064) * .73)
hero.crop((left, 0, left + 1064, hero.height)).save(out / 'hero.webp', quality=74, method=6)

# Close-up faces on the home page and breed pages.
(out / 'close').mkdir(exist_ok=True)
for f in sorted((img / 'close').glob('*.webp')):
    if not f.stem.endswith('-small'):
        Image.open(f).convert('RGB').resize((800, 800), Image.LANCZOS).save(out / 'close' / f.name, quality=68, method=6)

# Product pictures on cards. Product pages and close-ups keep the full size.
for f in sorted((img / 'studio').glob('*.webp')):
    if f.stem.endswith('-life'):
        continue
    p = Image.open(f)
    p.convert('RGBA' if 'A' in p.getbands() else 'RGB').resize((720, round(720 * p.height / p.width)), Image.LANCZOS).save(out / f.name, quality=78, method=6)
