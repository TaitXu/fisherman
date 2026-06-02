from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 84
H = 64

RED = (239, 37, 27, 255)
RED_DARK = (184, 22, 18, 255)
YELLOW = (255, 236, 18, 255)
YELLOW_LIGHT = (255, 247, 96, 255)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def fill_polygon(img: Image.Image, points, fill):
    ImageDraw.Draw(img).polygon(points, fill=fill)


def stroke_poly(img: Image.Image, points, color):
    loop = points + [points[0]]
    for (x1, y1), (x2, y2) in zip(loop, loop[1:]):
        steps = max(abs(x2 - x1), abs(y2 - y1))
        for i in range(steps + 1):
            x = round(x1 + (x2 - x1) * i / max(1, steps))
            y = round(y1 + (y2 - y1) * i / max(1, steps))
            pix(img, x, y, color)


def draw_burst():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    # Closely follows the reference silhouette: a wide symmetric 12-point burst.
    outer = [
        (41, 2),
        (48, 11),
        (61, 7),
        (59, 18),
        (76, 18),
        (68, 29),
        (81, 37),
        (62, 39),
        (66, 52),
        (50, 47),
        (42, 61),
        (34, 47),
        (18, 52),
        (22, 39),
        (3, 37),
        (16, 29),
        (8, 18),
        (25, 18),
        (23, 7),
        (36, 11),
    ]
    inner = [
        (41, 6),
        (47, 14),
        (58, 10),
        (56, 20),
        (71, 20),
        (64, 29),
        (76, 36),
        (59, 38),
        (62, 49),
        (48, 45),
        (42, 57),
        (36, 45),
        (22, 49),
        (25, 38),
        (8, 36),
        (20, 29),
        (13, 20),
        (28, 20),
        (26, 10),
        (37, 14),
    ]

    fill_polygon(img, outer, RED)
    fill_polygon(img, inner, YELLOW)
    stroke_poly(img, outer, RED_DARK)

    # A tiny highlight band on the upper-left helps it feel polished but still flat like the ref.
    highlights = [
        (30, 13), (31, 13), (32, 13), (44, 8), (45, 8), (46, 8),
        (55, 12), (56, 12), (57, 12), (24, 21), (25, 21),
    ]
    for x, y in highlights:
        pix(img, x, y, YELLOW_LIGHT)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "tag-sale-burst-reference-pixel.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw_burst()
