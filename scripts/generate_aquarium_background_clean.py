from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "aquarium-kit"
OUT_PATH = OUT_DIR / "aquarium-background-clean.png"

SCALE = 4
W = 280
H = 326

OUTLINE = (60, 43, 23, 255)
OUTLINE_DARK = (37, 26, 14, 255)
WOOD = (101, 74, 42, 255)
WOOD_SHADE = (74, 51, 26, 255)
WOOD_HIGHLIGHT = (152, 120, 73, 255)
LIGHT = (255, 243, 180, 255)
LIGHT_GLOW = (255, 236, 142, 255)
WATER_TOP = (205, 235, 248, 255)
WATER_MID = (121, 191, 232, 255)
WATER_BOTTOM = (58, 125, 179, 255)
SAND = (216, 198, 153, 255)
SAND_SHADE = (191, 171, 127, 255)
PLANT = (85, 143, 66, 255)
PLANT_DARK = (63, 112, 48, 255)
STONE = (108, 102, 94, 255)
STONE_DARK = (78, 74, 70, 255)


def draw_vertical_gradient(draw: ImageDraw.ImageDraw, box, top, mid, bottom):
    x0, y0, x1, y1 = box
    height = max(1, y1 - y0)
    for y in range(y0, y1):
        t = (y - y0) / max(1, height - 1)
        if t < 0.5:
            local = t / 0.5
            color = tuple(
                int(top[i] + (mid[i] - top[i]) * local) for i in range(3)
            ) + (255,)
        else:
            local = (t - 0.5) / 0.5
            color = tuple(
                int(mid[i] + (bottom[i] - mid[i]) * local) for i in range(3)
            ) + (255,)
        draw.line((x0, y, x1 - 1, y), fill=color)


def draw_plant(draw: ImageDraw.ImageDraw, x, y, h, w):
    for i in range(h):
        offset = (i // 3) % 2
        draw.rectangle((x + offset, y - i, x + w - 1 + offset, y - i), fill=PLANT)
    for leaf_y in range(0, h, 5):
        lx = x - 1 if (leaf_y // 5) % 2 == 0 else x + w
        ly = y - leaf_y
        draw.rectangle((lx, ly - 1, lx + 1, ly), fill=PLANT_DARK)


def draw_seaweed(draw: ImageDraw.ImageDraw, x, y, h):
    for i in range(h):
        offset = ((i // 4) % 3) - 1
        draw.rectangle((x + offset, y - i, x + 1 + offset, y - i), fill=PLANT)


def draw():
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    tank_x0, tank_y0 = 7, 6
    tank_x1, tank_y1 = 272, 314

    draw.rectangle((tank_x0, tank_y0, tank_x1, tank_y1), fill=OUTLINE_DARK)
    draw.rectangle((tank_x0 + 1, tank_y0 + 1, tank_x1 - 1, tank_y1 - 1), fill=WOOD)
    draw.rectangle((tank_x0 + 2, tank_y0 + 2, tank_x1 - 2, tank_y1 - 2), fill=OUTLINE)

    light_y0 = tank_y0 + 2
    light_y1 = 16
    draw.rectangle((tank_x0 + 5, light_y0 + 1, tank_x1 - 5, light_y1), fill=LIGHT_GLOW)
    draw.rectangle((tank_x0 + 6, light_y0 + 2, tank_x1 - 6, light_y1 - 1), fill=LIGHT)

    water_box = (tank_x0 + 2, 17, tank_x1 - 2, 284)
    draw_vertical_gradient(draw, water_box, WATER_TOP, WATER_MID, WATER_BOTTOM)

    sand_y0, sand_y1 = 285, 302
    draw.rectangle((tank_x0 + 2, sand_y0, tank_x1 - 2, sand_y1), fill=SAND)
    draw.rectangle((tank_x0 + 2, sand_y0, tank_x1 - 2, sand_y0 + 3), fill=SAND_SHADE)
    for x in range(tank_x0 + 8, tank_x1 - 8, 4):
        draw.point((x, sand_y0 + 4), fill=(175, 156, 114, 255))
    specks = [
        (24, 292), (38, 300), (69, 297), (93, 303), (140, 300), (196, 298), (232, 301),
        (61, 290), (111, 295), (165, 304), (205, 292), (247, 294),
    ]
    for px, py in specks:
        draw.rectangle((px, py, px, py), fill=(120, 101, 71, 255))

    draw.rectangle((72, 286, 79, 290), fill=STONE)
    draw.rectangle((80, 287, 84, 289), fill=STONE_DARK)
    draw.rectangle((214, 286, 221, 290), fill=STONE)
    draw.rectangle((222, 287, 226, 289), fill=STONE_DARK)

    draw_plant(draw, 28, 274, 20, 4)
    draw_plant(draw, 210, 279, 19, 4)
    draw_seaweed(draw, 106, 277, 10)

    rail_y0, rail_y1 = 304, 312
    draw.rectangle((tank_x0 + 1, rail_y0, tank_x1 - 1, rail_y1), fill=WOOD_SHADE)
    draw.rectangle((tank_x0 + 2, rail_y0 + 1, tank_x1 - 2, rail_y1 - 1), outline=OUTLINE_DARK)

    draw.rectangle((13, 314, 21, 321), fill=WOOD_SHADE)
    draw.rectangle((251, 314, 259, 321), fill=WOOD_SHADE)

    out = img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out.save(OUT_PATH)
    print(OUT_PATH)


if __name__ == "__main__":
    draw()
