from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "storage"

SCALE = 4
W, H = 390, 165

OUTLINE = (66, 43, 27, 255)
OUTLINE_SOFT = (108, 74, 49, 255)
SHADOW = (88, 68, 82, 112)
BODY = (248, 238, 210, 255)
BODY_MID = (237, 223, 188, 255)
BODY_DARK = (219, 198, 157, 255)
BODY_DEEP = (194, 165, 122, 255)
HILITE = (255, 248, 228, 255)
HANDLE = (239, 230, 205, 255)
HANDLE_SHADE = (200, 184, 153, 255)
HINGE = (205, 170, 102, 255)
HINGE_DARK = (164, 122, 57, 255)
SLOT_BG = (246, 226, 191, 255)
SLOT_FLOOR = (255, 243, 216, 255)
SLOT_SHADOW = (231, 208, 171, 255)
ACCENT = (121, 212, 228, 255)
ACCENT_DARK = (60, 162, 182, 255)


def rect(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, fill):
    draw.rectangle((x, y, x + w - 1, y + h - 1), fill=fill)


def pix(img: Image.Image, x: int, y: int, fill):
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), fill)


def fill_stepped_shape(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, color, pattern):
    for row in range(h):
        if row < len(pattern):
            offset = pattern[row]
        elif row >= h - len(pattern):
            offset = pattern[h - 1 - row]
        else:
            offset = 0
        span = w - offset * 2
        if span > 0:
            rect(draw, x + offset, y + row, span, 1, color)


def make_corner_pattern(radius: int):
    if radius <= 0:
        return []
    max_offset = max(1, radius // 2)
    pattern = []
    chunk = 2
    for row in range(radius):
        stepped_row = (row // chunk) * chunk
        t = stepped_row / max(1, radius - 1)
        offset = round((1 - t) * max_offset)
        pattern.append(offset)
    return pattern


def rounded_rect(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    w: int,
    h: int,
    r: int,
    border,
    fill,
    border_thickness: int = 1,
):
    outer_pattern = make_corner_pattern(r)

    fill_stepped_shape(draw, x, y, w, h, border, outer_pattern)

    inner_x = x + border_thickness
    inner_y = y + border_thickness
    inner_w = w - border_thickness * 2
    inner_h = h - border_thickness * 2
    if inner_w > 0 and inner_h > 0:
        inner_pattern = make_corner_pattern(max(0, r - border_thickness * 2))
        fill_stepped_shape(draw, inner_x, inner_y, inner_w, inner_h, fill, inner_pattern)


def generate_open_tackle_box():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    rect(draw, 32, 146, 326, 6, SHADOW)
    rect(draw, 54, 56, 282, 16, SHADOW)

    rounded_rect(draw, 42, 12, 306, 46, 12, OUTLINE, BODY, border_thickness=2)
    rect(draw, 54, 20, 282, 16, HILITE)
    rect(draw, 52, 39, 286, 3, BODY_DARK)
    rect(draw, 52, 42, 286, 1, BODY_MID)

    rounded_rect(draw, 150, 6, 90, 14, 4, ACCENT_DARK, ACCENT, border_thickness=2)
    rect(draw, 154, 9, 82, 2, (185, 239, 247, 255))

    rounded_rect(draw, 158, 26, 74, 12, 3, OUTLINE_SOFT, HANDLE, border_thickness=2)
    rect(draw, 162, 29, 66, 2, HILITE)
    rect(draw, 162, 33, 66, 1, HANDLE_SHADE)

    rect(draw, 78, 54, 22, 8, HINGE_DARK)
    rect(draw, 80, 55, 18, 6, HINGE)
    rect(draw, 290, 54, 22, 8, HINGE_DARK)
    rect(draw, 292, 55, 18, 6, HINGE)

    rounded_rect(draw, 24, 56, 342, 92, 10, OUTLINE, BODY_MID, border_thickness=2)
    rect(draw, 36, 66, 318, 12, HILITE)
    rect(draw, 36, 136, 318, 6, BODY_DEEP)

    rect(draw, 48, 78, 294, 50, BODY_DEEP)
    rect(draw, 50, 80, 290, 46, SLOT_BG)
    rect(draw, 52, 82, 286, 42, SLOT_FLOOR)

    cell = 62
    gap = 8
    total_w = cell * 4 + gap * 3
    start_x = (W - total_w) // 2
    y = 86
    for i in range(4):
        x = start_x + i * (cell + gap)
        rect(draw, x, y, cell, cell, OUTLINE_SOFT)
        rect(draw, x + 1, y + 1, cell - 2, cell - 2, OUTLINE_SOFT)
        rect(draw, x + 2, y + 2, cell - 4, cell - 4, SLOT_SHADOW)
        rect(draw, x + 4, y + 4, cell - 8, cell - 8, SLOT_FLOOR)
        rect(draw, x + 5, y + 4, cell - 10, 2, HILITE)
        rect(draw, x + 4, y + cell - 6, cell - 8, 2, BODY_DARK)
        pix(img, x, y, (0, 0, 0, 0))
        pix(img, x + cell - 1, y, (0, 0, 0, 0))
        pix(img, x, y + cell - 1, (0, 0, 0, 0))
        pix(img, x + cell - 1, y + cell - 1, (0, 0, 0, 0))
        for dx, dy in (
            (1, 0),
            (cell - 2, 0),
            (0, 1),
            (cell - 1, 1),
            (0, cell - 2),
            (cell - 1, cell - 2),
            (1, cell - 1),
            (cell - 2, cell - 1),
        ):
            pix(img, x + dx, y + dy, OUTLINE_SOFT)

    for px, py in (
        (58, 23),
        (332, 23),
        (40, 70),
        (348, 70),
        (56, 140),
        (330, 140),
    ):
        rect(draw, px, py, 2, 1, HILITE)

    for fx in (52, 324):
        rect(draw, fx, 144, 14, 4, BODY_DEEP)
        rect(draw, fx + 1, 144, 12, 2, BODY)

    scaled = img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    primary = OUT_DIR / "storage-panel-fishing-crate.png"
    backup = OUT_DIR / "storage-panel-tackle-box.png"
    scaled.save(primary)
    scaled.save(backup)
    return primary, backup


if __name__ == "__main__":
    primary, backup = generate_open_tackle_box()
    print(primary)
    print(backup)
