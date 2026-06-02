from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "map"

SCALE = 4
CANVAS = 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
PAPER = (238, 226, 184, 255)
PAPER_SHADE = (205, 189, 150, 255)
PAPER_DARK = (181, 164, 126, 255)
SEA = (107, 189, 206, 255)
SEA_DARK = (69, 134, 150, 255)
LAND = (106, 156, 92, 255)
LAND_DARK = (72, 112, 63, 255)
PIN = (216, 106, 87, 255)
PIN_DARK = (156, 67, 54, 255)
GOLD = (241, 203, 83, 255)
GOLD_DARK = (177, 125, 32, 255)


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

    # Folded map body with clearer silhouette.
    rect(d, 5, 8, 18, 15, OUTLINE)
    rect(d, 6, 9, 16, 13, PAPER)
    rect(d, 22, 10, 3, 12, OUTLINE)
    rect(d, 23, 11, 2, 10, PAPER_DARK)

    # Three simple folded panels.
    rect(d, 11, 9, 1, 13, PAPER_SHADE)
    rect(d, 16, 9, 1, 13, PAPER_SHADE)
    rect(d, 11, 10, 1, 11, PAPER_DARK)
    rect(d, 16, 10, 1, 11, PAPER_DARK)
    rect(d, 7, 22, 15, 2, PAPER_SHADE)
    rect(d, 9, 24, 12, 1, PAPER)

    # Minimal terrain blocks for map readability.
    land = {
        (8, 12), (9, 12), (10, 12), (8, 13), (9, 13), (10, 13), (11, 13),
        (9, 14), (10, 14), (11, 14), (12, 14),
        (17, 16), (18, 16), (19, 16), (18, 17), (19, 17), (18, 18)
    }
    water = {
        (14, 12), (15, 12), (16, 12), (15, 13), (16, 13), (17, 13),
        (14, 14), (15, 14), (16, 14), (15, 15), (16, 15)
    }
    for x, y in land:
        pix(img, x, y, LAND)
    for x, y in ((9, 12), (10, 12), (9, 13), (10, 13), (10, 14), (18, 16), (18, 17)):
        pix(img, x, y, LAND_DARK)
    for x, y in water:
        pix(img, x, y, SEA)
    for x, y in ((15, 12), (16, 12), (15, 13), (16, 14), (15, 15)):
        pix(img, x, y, SEA_DARK)

    # Simple dotted route.
    for x, y in ((12, 18), (14, 17), (16, 16)):
        pix(img, x, y, GOLD)
        pix(img, x + 1, y, GOLD_DARK)

    # Large map pin for instant recognition.
    pin = {
        (15, 10), (16, 10), (14, 11), (15, 11), (16, 11), (17, 11),
        (14, 12), (15, 12), (16, 12), (17, 12), (15, 13), (16, 13), (15, 14)
    }
    for x, y in pin:
        pix(img, x, y, PIN)
    for x, y in ((15, 10), (14, 11), (15, 11), (14, 12), (15, 12)):
        pix(img, x, y, PIN_DARK)
    for x, y in ((16, 11), (15, 12), (16, 12)):
        pix(img, x, y, PAPER)

    # Tiny highlight on the top-left fold.
    for x, y in ((7, 10), (8, 10), (7, 11)):
        pix(img, x, y, PAPER)

    return save_icon(img, "icon-map-folded.png")


def main():
    print(draw_icon())


if __name__ == "__main__":
    main()
