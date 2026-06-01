from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "encyclopedia"

SCALE = 4
CANVAS = 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
BOOK_GREEN = (74, 124, 102, 255)
BOOK_GREEN_DARK = (48, 86, 69, 255)
BOOK_GREEN_LIGHT = (111, 161, 135, 255)
BOOK_SPINE = (57, 94, 76, 255)
PAGE = (237, 226, 190, 255)
PAGE_SHADE = (205, 189, 150, 255)
GOLD = (241, 203, 83, 255)
GOLD_DARK = (177, 125, 32, 255)
GOLD_LIGHT = (255, 234, 150, 255)
RED = (206, 101, 84, 255)
RED_DARK = (146, 67, 55, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def new_canvas():
    return Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))


def save_icon(img: Image.Image, name: str):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / name
    img.resize((CANVAS * SCALE, CANVAS * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def draw_icon():
    img = new_canvas()
    d = ImageDraw.Draw(img)

    # Book body with a slight right-side thickness to sell the 3D angle.
    rect(d, 7, 7, 14, 17, OUTLINE)
    rect(d, 8, 8, 12, 15, BOOK_GREEN)
    rect(d, 9, 8, 2, 15, BOOK_SPINE)
    rect(d, 10, 9, 8, 2, BOOK_GREEN_LIGHT)
    rect(d, 20, 9, 3, 14, OUTLINE)
    rect(d, 21, 10, 2, 12, BOOK_GREEN_DARK)
    rect(d, 22, 11, 1, 9, BOOK_SPINE)

    # Lower page stack.
    rect(d, 10, 24, 11, 2, PAGE)
    rect(d, 9, 23, 11, 1, PAGE_SHADE)
    rect(d, 21, 23, 1, 2, PAGE_SHADE)
    pix(img, 22, 24, PAGE)
    pix(img, 21, 25, PAGE)

    # Strap / bookmark accent.
    rect(d, 17, 8, 2, 15, RED_DARK)
    rect(d, 17, 9, 1, 13, RED)

    # Gold fish emblem centered on the cover.
    emblem = {
        (12, 13), (13, 12), (14, 12), (15, 12), (16, 13),
        (12, 14), (13, 14), (14, 14), (15, 14), (16, 14),
        (13, 15), (14, 15), (15, 15),
        (12, 16), (13, 16), (14, 16), (15, 16), (16, 16),
        (11, 14), (17, 14), (17, 15)
    }
    for x, y in emblem:
        pix(img, x, y, GOLD)
    for x, y in ((13, 13), (14, 13), (15, 13), (13, 14), (14, 14), (13, 15), (14, 15), (13, 16)):
        pix(img, x, y, GOLD_LIGHT)
    for x, y in ((16, 14), (15, 15), (16, 15), (15, 16), (16, 16), (17, 14), (17, 15)):
        pix(img, x, y, GOLD_DARK)
    pix(img, 12, 14, OUTLINE)

    # Tiny page corner highlight.
    for x, y in ((10, 10), (11, 10), (10, 11)):
        pix(img, x, y, BOOK_GREEN_LIGHT)

    return save_icon(img, "icon-encyclopedia-book.png")


def main():
    print(draw_icon())


if __name__ == "__main__":
    main()
