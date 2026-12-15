"""Put the Pavilion logo on project photos and make their small copies.

    python scripts/mark-photos.py <folder of unmarked photos> <folder under public/assets>

For every photo NAME.webp (or .jpg) it writes two files:

    NAME-logo.webp    full size, white logo in a bottom corner. This is the one
                      named in the site's data files; visitors see it when they
                      enlarge a photo.
    NAME-small.webp   at most 800px wide, no logo. Cards and banners crop
                      photos to fit, which would cut a logo in half, so
                      src/utils/photos.js swaps this one in there.

A link-preview picture (NAME-share.jpg) gets only the logo version.

Keep the unmarked photos out of this repository: it is public. Renders are
skipped, because they are labelled "Artist's impression" instead.
Needs Pillow (pip install pillow).
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageOps

BRAND = Path(__file__).resolve().parent.parent / 'public' / 'brand'
SMALL_WIDE, SMALL_TALL = 800, 640

# Photos where a person or a sign is in the bottom right corner.
BOTTOM_LEFT = {
    'toa-corporation-men-at-work',
    'nairobi-housing-truss-beside-house',
    'installers-trowelling',
    'baridi-trowelling-ceiling',
}


def white_logo():
    """The stacked logo in white: the approved white house mark, with the name
    taken from the master artwork and recoloured, never retyped."""
    full = Image.open(BRAND / 'pavilion-logo-stacked.png').convert('RGBA')
    full = full.crop(full.getbbox())
    mark = Image.open(BRAND / 'pavilion-icon-white.png').convert('RGBA')
    mark = mark.crop(mark.getbbox())
    alpha = full.getchannel('A')
    # First empty row below the house: where the mark ends and the name starts.
    split = next(y for y in range(full.height // 3, full.height)
                 if alpha.crop((0, y, full.width, y + 1)).getbbox() is None)
    left, top, right, bottom = alpha.crop((0, 0, full.width, split)).getbbox()
    out = Image.new('RGBA', full.size, (255, 255, 255, 0))
    out.alpha_composite(mark.resize((right - left, bottom - top), Image.LANCZOS), (left, top))
    name_alpha = alpha.copy()
    name_alpha.paste(0, (0, 0, full.width, split))
    name = Image.new('RGBA', full.size, (255, 255, 255, 0))
    name.putalpha(name_alpha)
    out.alpha_composite(name)
    return out


def add_logo(photo, logo, left_corner):
    im = photo.convert('RGBA')
    # Sized by area, so it covers the same share of wide and tall photos.
    w = max(150, round((im.width * im.height) ** 0.5 * 0.17))
    h = round(w * logo.height / logo.width)
    gap = round(w * 0.16)
    x = gap if left_corner else im.width - w - gap
    y = im.height - h - gap
    # A soft dark corner keeps the white logo readable on bright photos.
    shade = Image.new('L', im.size, 0)
    x0, x1 = (-w, x + w + gap * 1.3) if left_corner else (x - gap * 1.3, im.width + w)
    ImageDraw.Draw(shade).rounded_rectangle((x0, y - gap * 1.1, x1, im.height + h), radius=w // 3, fill=150)
    dark = Image.new('RGBA', im.size, (0, 20, 10, 255))
    dark.putalpha(shade.filter(ImageFilter.GaussianBlur(w * 0.2)))
    im.alpha_composite(dark)
    im.alpha_composite(logo.resize((w, h), Image.LANCZOS), (x, y))
    return im.convert('RGB')


def save(im, path, quality):
    if path.suffix == '.webp':
        im.save(path, quality=quality, method=6)
    else:
        im.save(path, quality=quality, optimize=True, progressive=True)


def main(source, target):
    logo = white_logo()
    target.mkdir(parents=True, exist_ok=True)
    for path in sorted(source.iterdir()):
        if path.suffix.lower() not in ('.webp', '.jpg', '.jpeg') or path.stem.endswith('-render'):
            continue
        photo = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
        save(add_logo(photo, logo, path.stem in BOTTOM_LEFT), target / f'{path.stem}-logo{path.suffix}', 84)
        if not path.stem.endswith('-share'):
            width = min(photo.width, SMALL_WIDE if photo.width >= photo.height else SMALL_TALL)
            small = photo.resize((width, round(photo.height * width / photo.width)), Image.LANCZOS)
            save(small, target / f'{path.stem}-small{path.suffix}', 76)
        print(path.name)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(Path(sys.argv[1]), Path(sys.argv[2]))
