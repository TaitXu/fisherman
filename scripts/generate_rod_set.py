from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "tools" / "rod-set"

SCALE = 4
W, H = 92, 42

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
WOOD = (188, 136, 76, 255)
WOOD_LIGHT = (227, 184, 113, 255)
WOOD_DARK = (141, 95, 48, 255)
BAMBOO = (201, 175, 95, 255)
BAMBOO_DARK = (154, 127, 62, 255)
METAL = (216, 227, 226, 255)
METAL_DARK = (121, 141, 141, 255)
LINE = (195, 239, 246, 255)
LINE_SHADOW = (84, 186, 204, 255)
CYAN = (87, 201, 223, 255)
CYAN_DARK = (47, 147, 170, 255)
GREEN = (92, 178, 121, 255)
GREEN_DARK = (57, 121, 78, 255)
RED = (196, 60, 50, 255)
RED_DARK = (131, 36, 29, 255)
GOLD = (246, 207, 99, 255)
GOLD_DARK = (182, 126, 40, 255)
PURPLE = (172, 150, 233, 255)
PURPLE_DARK = (113, 90, 182, 255)
PINK = (233, 145, 199, 255)
WHITE = (255, 248, 228, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def rod_segment(draw: ImageDraw.ImageDraw, img: Image.Image, x: int, y: int, dark, mid, light):
    rect(draw, x, y, 2, 2, OUTLINE)
    rect(draw, x + 1, y, 2, 2, dark)
    rect(draw, x + 1, y + 1, 2, 1, mid)
    pix(img, x + 2, y, light)


def ring(draw: ImageDraw.ImageDraw, img: Image.Image, x: int, y: int, metal, metal_dark):
    rect(draw, x, y, 2, 3, OUTLINE)
    rect(draw, x + 1, y, 1, 3, metal_dark)
    pix(img, x + 2, y + 1, metal)
    pix(img, x + 2, y + 2, metal)


def line_and_hook(img: Image.Image, points, hook_color=METAL, hook_dark=METAL_DARK):
    for x, y in points:
        pix(img, x, y, LINE)
        if y < H - 1:
            pix(img, x, y + 1, LINE_SHADOW)

    hook_x, hook_y = points[-1]
    pix(img, hook_x - 1, hook_y, OUTLINE)
    pix(img, hook_x - 1, hook_y + 1, OUTLINE)
    pix(img, hook_x - 1, hook_y + 2, OUTLINE)
    pix(img, hook_x, hook_y + 3, OUTLINE)
    pix(img, hook_x + 1, hook_y + 3, OUTLINE)
    pix(img, hook_x + 1, hook_y + 2, hook_color)
    pix(img, hook_x, hook_y + 1, hook_dark)


def basic_bamboo():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    rect(d, 8, 27, 12, 5, OUTLINE)
    rect(d, 10, 27, 8, 5, BAMBOO_DARK)
    rect(d, 10, 28, 8, 3, BAMBOO)
    rect(d, 11, 28, 4, 1, WOOD_LIGHT)
    rect(d, 19, 26, 2, 7, OUTLINE)
    rect(d, 20, 27, 1, 5, RED_DARK)
    rect(d, 21, 26, 3, 7, OUTLINE)
    rect(d, 22, 27, 1, 5, RED)

    rod_points = [(24, 27), (27, 26), (30, 25), (33, 24), (36, 23), (39, 22), (42, 21), (45, 20), (48, 19), (51, 18)]
    for x, y in rod_points:
        rod_segment(d, img, x, y, BAMBOO_DARK, BAMBOO, WOOD_LIGHT)

    ring(d, img, 35, 22, METAL, METAL_DARK)
    ring(d, img, 44, 19, METAL, METAL_DARK)

    line_and_hook(img, [(49, 17), (51, 18), (53, 20), (54, 22), (54, 24), (53, 26), (52, 28)])
    out = OUT_DIR / "rod-basic-bamboo.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out)
    return out


def mechanical_river():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    rect(d, 6, 26, 11, 6, OUTLINE)
    rect(d, 8, 26, 7, 6, WOOD_DARK)
    rect(d, 8, 27, 7, 4, WOOD)
    rect(d, 17, 24, 3, 10, OUTLINE)
    rect(d, 18, 25, 1, 8, GREEN_DARK)
    rect(d, 20, 24, 4, 10, OUTLINE)
    rect(d, 21, 25, 2, 8, GREEN)

    rect(d, 24, 24, 5, 7, OUTLINE)
    rect(d, 25, 25, 3, 2, METAL)
    rect(d, 25, 27, 3, 3, METAL_DARK)

    rect(d, 23, 29, 12, 7, OUTLINE)
    rect(d, 24, 30, 10, 5, GREEN_DARK)
    rect(d, 26, 30, 6, 3, GREEN)
    rect(d, 31, 27, 3, 3, OUTLINE)
    rect(d, 32, 27, 1, 3, GOLD_DARK)
    pix(img, 33, 28, GOLD)
    rect(d, 21, 33, 2, 2, OUTLINE)
    pix(img, 20, 33, GOLD)

    rod_points = [
        (29, 26), (32, 25), (35, 24), (38, 23), (41, 22), (44, 21),
        (47, 20), (50, 19), (53, 18), (56, 17), (59, 16), (62, 15), (65, 14),
    ]
    for x, y in rod_points:
        rod_segment(d, img, x, y, WOOD_DARK, WOOD, CYAN)

    for x, y in ((38, 21), (47, 18), (56, 15), (63, 13)):
        ring(d, img, x, y, CYAN, CYAN_DARK)

    rect(d, 66, 13, 2, 2, OUTLINE)
    rect(d, 67, 13, 2, 2, METAL_DARK)
    pix(img, 68, 13, CYAN)
    pix(img, 69, 12, OUTLINE)
    pix(img, 70, 11, OUTLINE)

    line_and_hook(img, [(65, 11), (67, 12), (69, 14), (70, 16), (70, 19), (69, 22), (68, 25), (67, 28)], hook_color=CYAN, hook_dark=CYAN_DARK)
    rect(d, 61, 24, 3, 4, OUTLINE)
    rect(d, 62, 25, 1, 1, WHITE)
    rect(d, 62, 26, 1, 1, RED)
    out = OUT_DIR / "rod-advanced-river-mech.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out)
    return out


def starsea_legend():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    rect(d, 6, 26, 12, 6, OUTLINE)
    rect(d, 8, 26, 8, 6, WOOD_DARK)
    rect(d, 8, 27, 8, 4, WOOD)
    rect(d, 18, 24, 3, 10, OUTLINE)
    rect(d, 19, 25, 1, 8, PURPLE_DARK)
    rect(d, 21, 24, 4, 10, OUTLINE)
    rect(d, 22, 25, 2, 8, PURPLE)

    rect(d, 24, 24, 5, 7, OUTLINE)
    rect(d, 25, 25, 3, 2, METAL)
    rect(d, 25, 27, 3, 3, METAL_DARK)

    rect(d, 23, 29, 13, 7, OUTLINE)
    rect(d, 24, 30, 11, 5, PURPLE_DARK)
    rect(d, 26, 30, 7, 3, PURPLE)
    rect(d, 32, 27, 3, 3, OUTLINE)
    rect(d, 33, 27, 1, 3, GOLD_DARK)
    pix(img, 34, 28, GOLD)
    rect(d, 21, 33, 2, 2, OUTLINE)
    pix(img, 20, 33, GOLD)

    rod_points = [
        (30, 26), (33, 25), (36, 24), (39, 23), (42, 22), (45, 21),
        (48, 20), (51, 19), (54, 18), (57, 17), (60, 16), (63, 15),
        (66, 14), (69, 13), (72, 12), (75, 11),
    ]
    for i, (x, y) in enumerate(rod_points):
        light = PINK if i % 2 == 0 else WHITE
        rod_segment(d, img, x, y, PURPLE_DARK, PURPLE, light)

    for x, y in ((39, 22), (48, 19), (57, 16), (66, 13), (73, 10)):
        ring(d, img, x, y, PURPLE, PURPLE_DARK)

    rect(d, 76, 10, 2, 2, OUTLINE)
    rect(d, 77, 10, 2, 2, PURPLE_DARK)
    pix(img, 78, 10, WHITE)
    pix(img, 79, 9, WHITE)
    pix(img, 80, 8, PINK)
    pix(img, 81, 7, OUTLINE_SOFT)

    line_and_hook(img, [(75, 8), (77, 9), (79, 11), (80, 14), (80, 18), (79, 22), (78, 26), (77, 30)], hook_color=PURPLE, hook_dark=PURPLE_DARK)

    rect(d, 71, 24, 3, 5, OUTLINE)
    rect(d, 72, 25, 1, 1, WHITE)
    rect(d, 72, 26, 1, 1, PINK)
    pix(img, 70, 22, WHITE)
    pix(img, 72, 20, PINK)
    pix(img, 74, 22, WHITE)
    out = OUT_DIR / "rod-legend-starsea.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out)
    return out


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    outputs = [basic_bamboo(), mechanical_river(), starsea_legend()]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
