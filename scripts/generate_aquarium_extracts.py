from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/Taitspace/Documents/Fisherman")
OUT_DIR = ROOT / "ui-assets" / "aquarium-kit"
FONT_PATH = ROOT / "FUSION-PIXEL-10PX-MONOSPACED-JA.TTF"

SCALE = 4

OUTLINE = (37, 26, 20, 255)
BLUE = (80, 170, 255, 255)
BLUE_DARK = (43, 106, 198, 255)
ORANGE = (255, 163, 27, 255)
ORANGE_DARK = (210, 111, 28, 255)
YELLOW = (255, 219, 66, 255)
YELLOW_DARK = (212, 157, 45, 255)
RED = (239, 76, 56, 255)
RED_DARK = (181, 58, 44, 255)
PURPLE = (149, 97, 222, 255)
PURPLE_DARK = (104, 62, 170, 255)
PINK = (250, 97, 171, 255)
WHITE = (255, 249, 236, 255)
BROWN = (81, 58, 43, 255)
PANEL = (252, 249, 238, 255)
PANEL_SHADE = (228, 219, 196, 255)
TRACK = (244, 244, 244, 255)


def draw_pattern(pattern, palette, out_name):
    height = len(pattern)
    width = max(len(row) for row in pattern)
    img = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    for y, row in enumerate(pattern):
      for x, key in enumerate(row):
        if key == ".":
          continue
        img.putpixel((x, y), palette[key])
    out = img.resize((width * SCALE, height * SCALE), Image.Resampling.NEAREST)
    out_path = OUT_DIR / out_name
    out.save(out_path)
    return out_path


def draw_energy_panel():
    font = ImageFont.truetype(str(FONT_PATH), 18)
    small_font = ImageFont.truetype(str(FONT_PATH), 14)
    img = Image.new("RGBA", (160, 34), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 3, 122, 31), fill=OUTLINE)
    d.rectangle((2, 0, 120, 28), fill=PANEL)
    d.rectangle((8, 8, 26, 20), fill=PANEL)
    d.text((10, 7), "能量", font=font, fill=OUTLINE)
    d.rectangle((42, 8, 110, 20), fill=OUTLINE)
    d.rectangle((45, 11, 62, 17), fill=RED)
    d.rectangle((62, 11, 107, 17), fill=TRACK)
    d.rectangle((124, 6, 159, 26), fill=BROWN)
    d.text((128, 10), "23", font=font, fill=WHITE)
    out = img.resize((img.width * SCALE, img.height * SCALE), Image.Resampling.NEAREST)
    out_path = OUT_DIR / "aquarium-ui-energy-panel.png"
    out.save(out_path)

    label = Image.new("RGBA", (92, 22), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(label)
    d2.rectangle((0, 2, 91, 21), fill=BROWN)
    d2.rectangle((2, 0, 89, 19), fill=BROWN)
    d2.text((6, 3), "今天吃了 23 个碎片", font=small_font, fill=WHITE)
    label = label.resize((label.width * SCALE, label.height * SCALE), Image.Resampling.NEAREST)
    label_path = OUT_DIR / "aquarium-ui-fragment-banner.png"
    label.save(label_path)
    return out_path, label_path


def draw_preview(paths):
    assets = [Image.open(path).convert("RGBA") for path in paths]
    width = 600
    height = 520
    sheet = Image.new("RGBA", (width, height), (212, 240, 250, 255))
    d = ImageDraw.Draw(sheet)
    d.rectangle((0, 98, width, 168), fill=(173, 226, 244, 255))
    d.rectangle((0, 392, width, 520), fill=(96, 197, 234, 255))

    positions = [
      (34, 28), (278, 28), (34, 170), (218, 176), (412, 172),
      (44, 320), (214, 314), (404, 306),
    ]
    for asset, pos in zip(assets, positions):
      sheet.alpha_composite(asset, pos)

    out_path = OUT_DIR / "aquarium-assets-preview.png"
    sheet.save(out_path)
    return out_path


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    outputs = []

    outputs.append(
      draw_pattern(
        [
          "....ooo.........",
          "..oBBBBoo.......",
          ".oBWWBBBoo......",
          "oBBBBBBBBBoo....",
          "oBBBbBBBBBBBo...",
          "oBBBBBBBBBBBo...",
          "oBBBBBBBBBoo....",
          ".oBBBBBBBWo.....",
          "..ooBBBBoo......",
          "....ooo.........",
        ],
        {"o": OUTLINE, "B": BLUE, "b": BLUE_DARK, "W": WHITE},
        "aquarium-fish-blue.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          "....ooo.........",
          "..oYYYYoo.......",
          ".oYWWYYYo.......",
          "oYYYoYYYoo......",
          "oYYYoYYYYYoo....",
          "oYYYoYYYYYo.....",
          "oYYYoYYYoo......",
          ".oYWWYYYo.......",
          "..oYYYYoo.......",
          "....ooo.........",
        ],
        {"o": OUTLINE, "Y": YELLOW, "W": WHITE},
        "aquarium-fish-striped-yellow.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          "....ooo.........",
          "..oOOOOoo.......",
          ".oOWWOOOoo......",
          "oOOOOOOOOOoo....",
          "oOOOOOOOOOOoo...",
          "oOOOOOOOOOOoo...",
          "oOOOOOOOOOoo....",
          ".oOWWOOOoo......",
          "..oOOOOoo.......",
          "....ooo.........",
        ],
        {"o": OUTLINE, "O": ORANGE, "W": WHITE},
        "aquarium-fish-orange.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          "....ooo.........",
          "..oRRRRoo.......",
          ".oRWWRRRoo......",
          "oRRRRRRRRRoo....",
          "oRRRRRRRRRRo....",
          "oRRRRrRRRRRo....",
          "oRRRRRRRRRoo....",
          ".oRWWRRRoo......",
          "..oRRRRoo.......",
          "....ooo.........",
        ],
        {"o": OUTLINE, "R": RED, "r": RED_DARK, "W": WHITE},
        "aquarium-fish-red.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          ".....oo......",
          "...ooYYoo....",
          "..oYWWYYoo...",
          ".oYYYYYYYoo..",
          ".oYYYYYYYoo..",
          ".oYYYYYYYoo..",
          "..oYWWYYoo...",
          "...ooYYoo....",
          ".....oo......",
        ],
        {"o": OUTLINE, "Y": YELLOW, "W": WHITE},
        "aquarium-fish-gold.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          ".....ooo........",
          "...ooPPPoo......",
          "..oPRWWRPoo.....",
          ".oPPPPPPPoo.....",
          ".oPPPPPPPoo.....",
          ".oPPPPPPPoo.....",
          ".oPPPPPPPoo.....",
          "..oPPPPPoo......",
          "..oP.o.Poo......",
          "..oP.o.Poo......",
          "...o...o........",
        ],
        {"o": OUTLINE, "P": PURPLE, "R": RED, "W": WHITE},
        "aquarium-creature-purple.png",
      )
    )

    outputs.append(
      draw_pattern(
        [
          "...oooo....",
          "..oPPPPo...",
          "..oPWWPo...",
          "..oooooo...",
          "...l.l.....",
          "...l.l.....",
          "...l.l.....",
        ],
        {"o": OUTLINE, "P": PINK, "W": WHITE, "l": PINK},
        "aquarium-jelly-pink.png",
      )
    )

    energy_path, banner_path = draw_energy_panel()
    outputs.extend([energy_path, banner_path])
    preview_path = draw_preview(outputs)
    print(preview_path)
    for output in outputs:
      print(output)


if __name__ == "__main__":
    main()
