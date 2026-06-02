from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 80
H = 60

OUTLINE = (121, 37, 26, 255)
OUTLINE_DARK = (84, 22, 15, 255)
RED = (233, 40, 30, 255)
RED_DARK = (188, 25, 20, 255)
YELLOW = (255, 219, 37, 255)
YELLOW_LIGHT = (255, 240, 128, 255)
SHADOW = (120, 73, 57, 120)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def fill_polygon(img: Image.Image, points, fill):
    d = ImageDraw.Draw(img)
    d.polygon(points, fill=fill)


def draw_burst():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    # Shadow
    shadow_points = [
        (10, 18), (17, 13), (29, 14), (36, 8), (47, 10), (56, 5), (64, 10), (68, 19),
        (75, 24), (68, 30), (72, 39), (61, 40), (54, 49), (43, 45), (36, 53), (28, 45),
        (18, 47), (14, 39), (6, 36), (9, 28), (3, 22)
    ]
    fill_polygon(img, [(x + 2, y + 2) for x, y in shadow_points], SHADOW)

    # Outer yellow burst
    outer = [
        (8, 16), (16, 12), (28, 13), (35, 6), (47, 8), (57, 3), (66, 9), (69, 17),
        (78, 22), (69, 29), (74, 39), (63, 41), (56, 51), (44, 47), (36, 57), (27, 48),
        (16, 50), (12, 41), (3, 37), (6, 27), (0, 20)
    ]
    fill_polygon(img, outer, YELLOW)

    # Inner red burst
    inner = [
        (12, 18), (19, 15), (29, 16), (36, 11), (46, 12), (55, 8), (62, 13), (65, 19),
        (72, 23), (65, 28), (69, 36), (60, 37), (54, 45), (44, 42), (36, 49), (29, 43),
        (20, 44), (16, 37), (9, 34), (11, 27), (7, 22)
    ]
    fill_polygon(img, inner, RED)

    # Manual crisp outline around key corners
    outline_pts = outer + [outer[0]]
    for (x1, y1), (x2, y2) in zip(outline_pts, outline_pts[1:]):
        steps = max(abs(x2 - x1), abs(y2 - y1))
        for i in range(steps + 1):
            x = round(x1 + (x2 - x1) * i / max(1, steps))
            y = round(y1 + (y2 - y1) * i / max(1, steps))
            pix(img, x, y, OUTLINE)

    # Darker inner accents for depth
    accent_pts = inner + [inner[0]]
    for (x1, y1), (x2, y2) in zip(accent_pts, accent_pts[1:]):
        steps = max(abs(x2 - x1), abs(y2 - y1))
        for i in range(steps + 1):
            x = round(x1 + (x2 - x1) * i / max(1, steps))
            y = round(y1 + (y2 - y1) * i / max(1, steps))
            if (i % 3) != 1:
                pix(img, x, y, RED_DARK)

    # Top-left highlight
    highlights = [
        (18, 16), (19, 16), (20, 16), (30, 17), (31, 17), (37, 12), (47, 13), (56, 10),
        (61, 14), (15, 19), (16, 19), (17, 19)
    ]
    for x, y in highlights:
        pix(img, x, y, YELLOW_LIGHT)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / "tag-sale-burst-blank.png"
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    print(out_path)


if __name__ == "__main__":
    draw_burst()
