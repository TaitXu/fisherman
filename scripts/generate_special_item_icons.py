from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "items"

SCALE = 4
CANVAS = 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
METAL = (208, 208, 214, 255)
METAL_DARK = (147, 148, 156, 255)
METAL_LIGHT = (236, 236, 240, 255)
LABEL = (240, 244, 232, 255)
LABEL_SHADE = (209, 223, 201, 255)
RED = (214, 118, 102, 255)
RED_DARK = (160, 82, 68, 255)
GREEN = (132, 181, 69, 255)
GREEN_MID = (108, 154, 53, 255)
GREEN_DARK = (71, 115, 39, 255)
GOLD = (241, 203, 83, 255)
GOLD_DARK = (177, 125, 32, 255)
GOLD_LIGHT = (255, 234, 150, 255)
BOOK = (53, 57, 65, 255)
BOOK_DARK = (31, 34, 41, 255)
BOOK_EDGE = (88, 96, 108, 255)
PAGE = (229, 221, 190, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def new_canvas():
    return Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))


def save_item(img: Image.Image, name: str):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / name
    img.resize((CANVAS * SCALE, CANVAS * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def draw_spinach_can():
    img = new_canvas()
    d = ImageDraw.Draw(img)

    top = [
        (10, 7, 12), (9, 8, 14), (8, 9, 16), (9, 10, 14), (10, 11, 12)
    ]
    for x, y, w in top:
        rect(d, x, y, w, 1, OUTLINE)
    for x, y, w in ((10, 8, 12), (9, 9, 14), (10, 10, 12)):
        rect(d, x, y, w, 1, METAL_LIGHT)
    for x, y, w in ((11, 8, 10), (10, 9, 12), (11, 10, 10)):
        rect(d, x, y, w, 1, METAL)

    rect(d, 8, 12, 16, 12, OUTLINE)
    rect(d, 9, 12, 13, 12, METAL)
    rect(d, 22, 12, 2, 12, METAL_DARK)
    rect(d, 10, 13, 11, 10, LABEL)
    rect(d, 10, 13, 11, 2, RED)
    rect(d, 10, 21, 11, 1, RED_DARK)
    rect(d, 9, 13, 1, 10, OUTLINE_SOFT)
    rect(d, 20, 13, 1, 8, LABEL_SHADE)
    rect(d, 10, 24, 12, 2, METAL_DARK)
    rect(d, 11, 24, 10, 1, METAL)
    rect(d, 12, 25, 8, 1, OUTLINE_SOFT)

    leaf = [
        (15, 15), (14, 16), (13, 17), (12, 18), (13, 19), (14, 20), (15, 21),
        (16, 20), (17, 19), (18, 18), (17, 16), (16, 15)
    ]
    for x, y in leaf:
        pix(img, x, y, GREEN)
    for x, y in (
        (14, 17), (15, 17), (16, 17), (13, 18), (14, 18), (15, 18), (16, 18), (17, 18),
        (14, 19), (15, 19), (16, 19), (15, 20)
    ):
        pix(img, x, y, GREEN_MID)
    for x, y in ((12, 19), (13, 20), (16, 16), (17, 17), (17, 18), (16, 20)):
        pix(img, x, y, GREEN_DARK)
    for x, y in ((15, 16), (15, 17), (15, 18), (14, 18), (16, 18)):
        pix(img, x, y, LABEL_SHADE)
    pix(img, 15, 22, GREEN_DARK)
    pix(img, 14, 23, GREEN_DARK)
    pix(img, 16, 23, GREEN_DARK)

    return save_item(img, "item-spinach-can.png")


def draw_gold_hook():
    img = new_canvas()
    d = ImageDraw.Draw(img)

    head_outline = {
        (13, 4), (14, 4), (15, 4), (16, 4), (17, 4),
        (12, 5), (18, 5), (11, 6), (19, 6), (11, 7), (19, 7),
        (11, 8), (19, 8), (12, 9), (18, 9), (13, 10), (14, 10), (15, 10), (16, 10), (17, 10),
    }
    for x, y in head_outline:
        pix(img, x, y, OUTLINE)
    for x, y in (
        (13, 5), (14, 5), (15, 5), (16, 5), (17, 5),
        (12, 6), (13, 6), (14, 6), (15, 6), (16, 6), (17, 6), (18, 6),
        (12, 7), (13, 7), (14, 7), (15, 7), (16, 7), (17, 7), (18, 7),
        (12, 8), (13, 8), (14, 8), (15, 8), (16, 8), (17, 8), (18, 8),
        (13, 9), (14, 9), (15, 9), (16, 9), (17, 9)
    ):
        pix(img, x, y, GOLD)
    for x, y in (
        (13, 6), (14, 6), (15, 6), (12, 7), (13, 7), (14, 7), (15, 7), (13, 8), (14, 8), (15, 8)
    ):
        pix(img, x, y, GOLD_LIGHT)
    for x, y in (
        (17, 6), (18, 6), (17, 7), (18, 7), (16, 8), (17, 8), (18, 8), (16, 9), (17, 9)
    ):
        pix(img, x, y, GOLD_DARK)

    loop_outline = {
        (9, 6), (10, 6), (8, 7), (11, 7), (8, 8), (11, 8), (9, 9), (10, 9)
    }
    for x, y in loop_outline:
        pix(img, x, y, OUTLINE)
    for x, y in ((9, 7), (10, 7), (9, 8), (10, 8)):
        pix(img, x, y, GOLD)
    for x, y in ((9, 7), (9, 8)):
        pix(img, x, y, GOLD_LIGHT)
    for x, y in ((10, 7), (10, 8)):
        pix(img, x, y, GOLD_DARK)
    for x, y in ((9, 8), (10, 8)):
        pix(img, x, y, (0, 0, 0, 0))

    rect(d, 13, 11, 5, 6, OUTLINE)
    rect(d, 14, 11, 3, 6, GOLD)
    rect(d, 16, 11, 1, 6, GOLD_DARK)
    rect(d, 14, 11, 1, 4, GOLD_LIGHT)

    for x, y in ((13, 16), (12, 17), (13, 17)):
        pix(img, x, y, OUTLINE)
    for x, y in ((14, 16), (14, 17)):
        pix(img, x, y, GOLD_DARK)

    shank = [(15, y) for y in range(17, 25)] + [(16, y) for y in range(17, 25)]
    for x, y in shank:
        pix(img, x, y, OUTLINE)
    for y in range(17, 25):
        pix(img, 15, y, GOLD_LIGHT)
        pix(img, 16, y, GOLD_DARK)

    curve_outline = {
        (14, 24), (13, 25), (12, 26), (11, 27), (10, 27), (9, 27), (8, 26), (7, 25), (6, 24),
        (5, 23), (5, 22), (5, 21), (6, 20), (7, 19), (8, 18), (9, 17), (10, 16),
        (11, 15), (12, 14)
    }
    for x, y in curve_outline:
        pix(img, x, y, OUTLINE)
    curve_fill = {
        (14, 23), (13, 24), (12, 25), (11, 26), (10, 26), (9, 26), (8, 25), (7, 24),
        (6, 23), (6, 22), (6, 21), (7, 20), (8, 19), (9, 18), (10, 17), (11, 16), (12, 15)
    }
    for x, y in curve_fill:
        pix(img, x, y, GOLD)
    for x, y in ((14, 23), (13, 24), (12, 25), (11, 26), (10, 26), (9, 25), (8, 24), (7, 23), (7, 22), (8, 20), (9, 19), (10, 18)):
        pix(img, x, y, GOLD_LIGHT)
    for x, y in ((12, 15), (11, 16), (10, 17), (9, 18), (8, 19), (7, 20), (6, 21), (6, 22), (6, 23)):
        pix(img, x, y, GOLD_DARK)

    barb_outline = {(9, 17), (8, 16), (8, 15), (9, 14)}
    for x, y in barb_outline:
        pix(img, x, y, OUTLINE)
    for x, y in ((9, 16), (9, 15)):
        pix(img, x, y, GOLD)
    pix(img, 9, 15, GOLD_LIGHT)

    return save_item(img, "item-gold-hook.png")


def draw_prophet_manual():
    img = new_canvas()
    d = ImageDraw.Draw(img)

    rect(d, 7, 7, 14, 17, OUTLINE)
    rect(d, 8, 8, 12, 15, BOOK)
    rect(d, 20, 9, 3, 15, OUTLINE)
    rect(d, 21, 10, 2, 13, BOOK_DARK)
    rect(d, 10, 24, 12, 2, PAGE)
    rect(d, 9, 23, 11, 1, PAGE)
    rect(d, 9, 8, 2, 15, BOOK_EDGE)
    rect(d, 20, 11, 4, 8, OUTLINE)
    rect(d, 21, 12, 2, 6, BOOK)
    rect(d, 22, 13, 1, 4, BOOK_EDGE)
    pix(img, 23, 19, OUTLINE_SOFT)
    pix(img, 22, 24, PAGE)
    pix(img, 21, 25, PAGE)

    sigil = (
        (14, 11), (12, 12), (16, 12), (11, 14), (17, 14), (12, 16), (16, 16), (14, 17),
        (14, 13), (13, 14), (15, 14), (14, 15)
    )
    for x, y in sigil:
        pix(img, x, y, GOLD)
    for x, y in ((14, 12), (12, 14), (16, 14), (14, 16)):
        pix(img, x, y, GOLD_LIGHT)
    for x, y in ((11, 13), (17, 13), (13, 17), (15, 17)):
        pix(img, x, y, GOLD_DARK)

    for x, y in ((11, 11), (17, 11), (10, 14), (18, 14), (11, 17), (17, 17)):
        pix(img, x, y, GOLD_DARK)
    for x, y in ((11, 12), (17, 12), (10, 13), (18, 13), (10, 15), (18, 15), (11, 16), (17, 16)):
        pix(img, x, y, GOLD)

    return save_item(img, "item-prophet-manual.png")


def main():
    outputs = [
        draw_spinach_can(),
        draw_gold_hook(),
        draw_prophet_manual(),
    ]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
