from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "tools"

SCALE = 4
W, H = 72, 32

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
WOOD = (188, 136, 76, 255)
WOOD_LIGHT = (227, 184, 113, 255)
WOOD_DARK = (141, 95, 48, 255)
WRAP = (196, 60, 50, 255)
WRAP_DARK = (131, 36, 29, 255)
METAL = (216, 227, 226, 255)
METAL_DARK = (121, 141, 141, 255)
LINE = (195, 239, 246, 255)
LINE_SHADOW = (84, 186, 204, 255)
REEL = (87, 201, 223, 255)
REEL_DARK = (47, 147, 170, 255)
GOLD = (246, 207, 99, 255)
GOLD_DARK = (182, 126, 40, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def outline_pixel(img: Image.Image, x: int, y: int, fill):
    pix(img, x, y, fill)
    pix(img, x + 1, y, fill)
    pix(img, x, y + 1, fill)


def rod_segment(draw: ImageDraw.ImageDraw, img: Image.Image, x: int, y: int):
    rect(draw, x, y, 2, 2, OUTLINE)
    rect(draw, x + 1, y, 2, 2, WOOD_DARK)
    rect(draw, x + 1, y + 1, 2, 1, WOOD)
    pix(img, x + 2, y, WOOD_LIGHT)


def metal_ring(draw: ImageDraw.ImageDraw, img: Image.Image, x: int, y: int):
    rect(draw, x, y, 2, 3, OUTLINE)
    rect(draw, x + 1, y, 1, 3, METAL_DARK)
    pix(img, x + 2, y + 1, METAL)
    pix(img, x + 2, y + 2, METAL)


def generate_fishing_rod():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Cork handle.
    rect(draw, 8, 22, 10, 5, OUTLINE)
    rect(draw, 10, 22, 6, 5, WOOD_DARK)
    rect(draw, 10, 23, 6, 3, WOOD)
    rect(draw, 11, 23, 4, 1, WOOD_LIGHT)
    rect(draw, 17, 21, 2, 7, OUTLINE)
    rect(draw, 18, 22, 1, 5, WRAP_DARK)

    # Grip wrap.
    rect(draw, 19, 21, 3, 7, OUTLINE)
    rect(draw, 20, 22, 1, 5, WRAP)
    pix(img, 21, 23, WRAP_DARK)
    pix(img, 21, 25, WRAP_DARK)

    # Reel seat.
    rect(draw, 22, 21, 4, 6, OUTLINE)
    rect(draw, 23, 22, 2, 1, METAL)
    rect(draw, 23, 24, 2, 2, METAL_DARK)

    # Reel body.
    rect(draw, 21, 25, 8, 5, OUTLINE)
    rect(draw, 22, 26, 6, 3, REEL_DARK)
    rect(draw, 23, 26, 4, 2, REEL)
    rect(draw, 26, 24, 2, 2, OUTLINE)
    rect(draw, 27, 24, 1, 2, GOLD_DARK)
    pix(img, 28, 25, GOLD)
    rect(draw, 20, 28, 2, 2, OUTLINE)
    pix(img, 22, 29, GOLD_DARK)
    pix(img, 19, 28, GOLD)

    # Rod shaft, stepped diagonally upward.
    rod_points = [
        (25, 22), (28, 21), (31, 20), (34, 19), (37, 18), (40, 17),
        (43, 16), (46, 15), (49, 14), (52, 13), (55, 12), (58, 11),
    ]
    for x, y in rod_points:
        rod_segment(draw, img, x, y)

    # Tip transition.
    rect(draw, 60, 10, 2, 2, OUTLINE)
    rect(draw, 61, 10, 2, 2, WOOD_DARK)
    pix(img, 62, 10, WOOD_LIGHT)
    pix(img, 63, 9, OUTLINE)
    pix(img, 64, 8, OUTLINE)
    pix(img, 65, 7, OUTLINE_SOFT)

    # Guide rings.
    for x, y in ((34, 17), (43, 14), (52, 11)):
        metal_ring(draw, img, x, y)

    # Fishing line with stepped curve.
    line_points = [
        (54, 9), (56, 9), (58, 10), (60, 12), (61, 14), (61, 16),
        (60, 18), (59, 20), (58, 22), (57, 24),
    ]
    for x, y in line_points:
        pix(img, x, y, LINE)
        if y < H - 1:
            pix(img, x, y + 1, LINE_SHADOW)

    # Hook.
    pix(img, 56, 24, OUTLINE)
    pix(img, 56, 25, OUTLINE)
    pix(img, 56, 26, OUTLINE)
    pix(img, 57, 27, OUTLINE)
    pix(img, 58, 27, OUTLINE)
    pix(img, 58, 26, METAL)
    pix(img, 57, 25, METAL_DARK)

    # Small bobber charm so it reads more clearly in the project style.
    rect(draw, 51, 22, 3, 4, OUTLINE)
    rect(draw, 52, 23, 1, 1, WHITE := (255, 248, 228, 255))
    rect(draw, 52, 24, 1, 1, WRAP)

    scaled = img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "tool-fishing-rod.png"
    scaled.save(out_path)
    return out_path


if __name__ == "__main__":
    print(generate_fishing_rod())
