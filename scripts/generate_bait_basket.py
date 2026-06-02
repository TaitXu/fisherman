from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "items"

SCALE = 4
CANVAS = 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
BASKET = (178, 129, 76, 255)
BASKET_DARK = (129, 88, 47, 255)
BASKET_LIGHT = (208, 164, 104, 255)
ROPE = (224, 202, 148, 255)
LINER = (229, 217, 188, 255)
GREEN = (111, 165, 88, 255)
GREEN_DARK = (73, 113, 59, 255)
PINK = (233, 139, 157, 255)
PINK_DARK = (180, 91, 109, 255)
WHITE = (255, 250, 235, 255)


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


def draw_bait_basket():
    img = new_canvas()
    d = ImageDraw.Draw(img)

    # Handle
    rect(d, 10, 5, 12, 2, OUTLINE)
    rect(d, 11, 4, 10, 1, OUTLINE)
    rect(d, 12, 3, 8, 1, OUTLINE_SOFT)
    rect(d, 12, 5, 8, 1, ROPE)

    # Basket rim
    rect(d, 7, 9, 18, 4, OUTLINE)
    rect(d, 8, 10, 16, 2, BASKET_LIGHT)
    rect(d, 9, 12, 14, 1, BASKET_DARK)

    # Basket body
    rect(d, 6, 13, 20, 12, OUTLINE)
    rect(d, 7, 14, 18, 10, BASKET)
    rect(d, 8, 14, 16, 2, LINER)
    rect(d, 8, 23, 16, 1, BASKET_DARK)
    rect(d, 23, 14, 2, 10, BASKET_DARK)
    rect(d, 7, 16, 1, 7, BASKET_LIGHT)

    # Woven pattern
    for y in (16, 19, 22):
        rect(d, 8, y, 15, 1, BASKET_LIGHT)
    for x in (10, 14, 18, 22):
        rect(d, x, 15, 1, 8, BASKET_DARK)
    for x, y in ((9, 18), (13, 17), (17, 18), (21, 17)):
        rect(d, x, y, 2, 1, BASKET_DARK)
    for x, y in ((11, 20), (15, 21), (19, 20)):
        rect(d, x, y, 2, 1, BASKET_LIGHT)

    # Bait contents peeking out
    rect(d, 10, 11, 3, 3, GREEN)
    rect(d, 12, 10, 2, 4, GREEN_DARK)
    rect(d, 16, 10, 4, 3, PINK)
    rect(d, 17, 11, 1, 3, PINK_DARK)
    rect(d, 19, 11, 2, 2, WHITE)

    # Side knots
    rect(d, 5, 15, 2, 3, OUTLINE)
    rect(d, 25, 15, 2, 3, OUTLINE)
    rect(d, 6, 16, 1, 1, ROPE)
    rect(d, 25, 16, 1, 1, ROPE)

    return save_item(img, "item-bait-basket.png")


def main():
    print(draw_bait_basket())


if __name__ == "__main__":
    main()
