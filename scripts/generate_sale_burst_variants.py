from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "signs"

SCALE = 4
W = 88
H = 68

OUTLINE = (121, 37, 26, 255)
OUTLINE_DARK = (84, 22, 15, 255)
RED = (233, 40, 30, 255)
RED_DARK = (188, 25, 20, 255)
YELLOW = (255, 219, 37, 255)
YELLOW_LIGHT = (255, 240, 128, 255)
PAPER = (255, 249, 236, 255)
PAPER_SHADE = (241, 232, 207, 255)
SHADOW = (120, 73, 57, 120)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def fill_polygon(img: Image.Image, points, fill):
    d = ImageDraw.Draw(img)
    d.polygon(points, fill=fill)


def stroke_poly(img: Image.Image, points, color, dotted=False):
    outline_pts = points + [points[0]]
    for (x1, y1), (x2, y2) in zip(outline_pts, outline_pts[1:]):
        steps = max(abs(x2 - x1), abs(y2 - y1))
        for i in range(steps + 1):
            if dotted and (i % 3) == 1:
                continue
            x = round(x1 + (x2 - x1) * i / max(1, steps))
            y = round(y1 + (y2 - y1) * i / max(1, steps))
            pix(img, x, y, color)


def draw_header_price_variant():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    shadow = [
        (10, 18), (20, 10), (35, 10), (43, 4), (57, 6), (68, 3), (77, 10), (80, 20),
        (86, 26), (80, 34), (83, 45), (72, 48), (63, 58), (49, 55), (41, 64), (31, 58),
        (19, 60), (14, 50), (5, 46), (8, 34), (2, 26)
    ]
    fill_polygon(img, [(x + 2, y + 2) for x, y in shadow], SHADOW)

    outer = [
        (8, 16), (18, 9), (34, 9), (42, 2), (57, 4), (69, 1), (79, 9), (82, 18),
        (88, 24), (82, 33), (85, 45), (73, 48), (64, 60), (49, 57), (40, 66), (29, 60),
        (17, 62), (11, 51), (2, 47), (5, 33), (0, 24)
    ]
    inner = [
        (12, 19), (21, 13), (34, 13), (42, 8), (56, 9), (67, 7), (75, 13), (78, 21),
        (83, 26), (78, 33), (81, 42), (70, 45), (62, 54), (49, 52), (41, 59), (32, 54),
        (21, 55), (16, 46), (8, 43), (10, 33), (6, 27)
    ]
    fill_polygon(img, outer, YELLOW)
    fill_polygon(img, inner, RED)
    stroke_poly(img, outer, OUTLINE)
    stroke_poly(img, inner, RED_DARK, dotted=True)

    # Header area
    rect(d, 19, 12, 50, 12, PAPER)
    rect(d, 19, 12, 50, 2, PAPER_SHADE)
    rect(d, 19, 22, 50, 2, PAPER_SHADE)

    # Price area
    rect(d, 18, 29, 52, 18, PAPER)
    rect(d, 18, 29, 52, 2, PAPER_SHADE)
    rect(d, 18, 45, 52, 2, PAPER_SHADE)

    for x, y in (
        (22, 14), (23, 14), (24, 14), (35, 15), (36, 15), (47, 12), (61, 14), (71, 11),
        (17, 20), (18, 20), (19, 20)
    ):
        pix(img, x, y, YELLOW_LIGHT)

    return img


def draw_symmetric_variant():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    shadow = [
        (15, 12), (29, 9), (44, 3), (59, 9), (73, 12), (78, 24), (86, 34),
        (78, 44), (73, 56), (59, 59), (44, 65), (29, 59), (15, 56), (10, 44),
        (2, 34), (10, 24)
    ]
    fill_polygon(img, [(x + 2, y + 2) for x, y in shadow], SHADOW)

    outer = [
        (13, 10), (28, 7), (44, 0), (60, 7), (75, 10), (81, 23), (88, 34),
        (81, 45), (75, 58), (60, 61), (44, 68), (28, 61), (13, 58), (7, 45),
        (0, 34), (7, 23)
    ]
    inner = [
        (18, 15), (30, 12), (44, 6), (58, 12), (70, 15), (75, 25), (81, 34),
        (75, 43), (70, 53), (58, 56), (44, 62), (30, 56), (18, 53), (13, 43),
        (7, 34), (13, 25)
    ]
    fill_polygon(img, outer, YELLOW)
    fill_polygon(img, inner, RED)
    stroke_poly(img, outer, OUTLINE)
    stroke_poly(img, inner, RED_DARK, dotted=True)

    # Broad centered writable area
    rect(d, 20, 19, 48, 30, PAPER)
    rect(d, 20, 19, 48, 2, PAPER_SHADE)
    rect(d, 20, 47, 48, 2, PAPER_SHADE)

    # Small top label strip placeholder
    rect(d, 28, 11, 32, 7, PAPER)
    rect(d, 28, 11, 32, 2, PAPER_SHADE)

    for x, y in (
        (25, 12), (26, 12), (27, 12), (37, 10), (38, 10), (44, 7), (52, 10), (62, 12),
        (69, 17), (70, 17), (71, 17)
    ):
        pix(img, x, y, YELLOW_LIGHT)

    return img


def save(img: Image.Image, name: str):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / name
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(out_path)
    return out_path


def main():
    outputs = [
        save(draw_header_price_variant(), "tag-sale-burst-header-price-blank.png"),
        save(draw_symmetric_variant(), "tag-sale-burst-symmetric-blank.png"),
    ]
    for output in outputs:
        print(output)


if __name__ == "__main__":
    main()
