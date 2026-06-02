from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 74
H = 42

OUTLINE = (66, 43, 27, 255)
OUTLINE_DARK = (45, 28, 16, 255)
RED = (225, 104, 88, 255)
RED_DARK = (173, 70, 58, 255)
RED_LIGHT = (242, 146, 131, 255)
PAPER = (252, 243, 223, 255)
PAPER_SHADE = (223, 207, 176, 255)
PAPER_LIGHT = (255, 249, 236, 255)
HOLE = (228, 218, 195, 255)
SHADOW = (118, 86, 70, 180)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def draw_tag():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Drop shadow
    rect(d, 8, 33, 54, 3, SHADOW)

    # Main tag body, angled like a supermarket sale label.
    rect(d, 8, 8, 46, 24, OUTLINE_DARK)
    rect(d, 9, 9, 44, 22, OUTLINE)
    rect(d, 11, 11, 40, 18, RED)
    rect(d, 11, 11, 40, 3, RED_LIGHT)
    rect(d, 11, 26, 40, 3, RED_DARK)

    # White writable center area.
    rect(d, 16, 15, 28, 10, PAPER)
    rect(d, 16, 15, 28, 2, PAPER_LIGHT)
    rect(d, 16, 23, 28, 2, PAPER_SHADE)

    # Cut corner / folded right end.
    rect(d, 53, 13, 8, 14, OUTLINE_DARK)
    rect(d, 52, 14, 8, 12, OUTLINE)
    rect(d, 51, 15, 8, 10, RED)
    rect(d, 51, 15, 8, 2, RED_LIGHT)
    rect(d, 51, 23, 8, 2, RED_DARK)
    for x, y in ((59, 15), (58, 16), (57, 17), (56, 18), (55, 19), (54, 20), (53, 21), (52, 22), (51, 23)):
        pix(img, x, y, (0, 0, 0, 0))
    for x, y in ((58, 15), (57, 16), (56, 17), (55, 18), (54, 19), (53, 20), (52, 21)):
        pix(img, x, y, OUTLINE)
    for x, y in ((57, 15), (56, 16), (55, 17), (54, 18), (53, 19), (52, 20)):
        pix(img, x, y, RED_LIGHT)

    # String hole
    rect(d, 13, 16, 4, 4, OUTLINE)
    rect(d, 14, 17, 2, 2, HOLE)

    # Tiny notch details for price-tag feel.
    rect(d, 20, 27, 6, 1, RED_LIGHT)
    rect(d, 31, 27, 4, 1, RED_LIGHT)
    rect(d, 47, 18, 2, 4, RED_DARK)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "tag-sale-blank.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw_tag()
