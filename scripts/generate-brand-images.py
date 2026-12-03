#!/usr/bin/env python3
"""Create the favicon set and Open Graph image for yucorexmastree.com.

Brand colors match the site: navy #102039 and gold #d4a85a.
The photograph is an existing catalog image (public/products/catalog-003-1.webp).
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
NAVY = (16, 32, 57, 255)
GOLD = (212, 168, 90, 255)
TRUNK = (122, 86, 48, 255)
WHITE = (255, 255, 255, 255)

SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
SANS_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"


def draw_icon(size: int) -> Image.Image:
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    radius = max(2, int(size * 0.18))
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=NAVY)

    def triangle(top, half_width, base):
        center = size / 2
        draw.polygon(
            [(center, top), (center - half_width, base), (center + half_width, base)],
            fill=GOLD,
        )

    triangle(size * 0.14, size * 0.14, size * 0.40)
    triangle(size * 0.30, size * 0.24, size * 0.60)
    triangle(size * 0.46, size * 0.34, size * 0.78)
    draw.rectangle((size * 0.44, size * 0.76, size * 0.56, size * 0.88), fill=TRUNK)
    return image


def save_icons() -> None:
    master = draw_icon(512)
    master.save(PUBLIC / "icon-512.png", optimize=True)
    master.resize((192, 192), Image.Resampling.LANCZOS).save(PUBLIC / "icon-192.png", optimize=True)
    master.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / "apple-touch-icon.png", optimize=True)
    icon32 = master.resize((32, 32), Image.Resampling.LANCZOS)
    icon32.save(PUBLIC / "favicon-32.png", optimize=True)
    icon16 = master.resize((16, 16), Image.Resampling.LANCZOS)
    icon48 = master.resize((48, 48), Image.Resampling.LANCZOS)
    icon32.save(
        PUBLIC / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=[icon16, icon48],
    )


def cover(image: Image.Image, width: int, height: int) -> Image.Image:
    scale = max(width / image.width, height / image.height)
    resized = image.resize((int(image.width * scale), int(image.height * scale)), Image.Resampling.LANCZOS)
    left = (resized.width - width) // 2
    top = (resized.height - height) // 2
    return resized.crop((left, top, left + width, top + height))


def save_og() -> None:
    width, height = 1200, 630
    canvas = Image.new("RGB", (width, height), NAVY[:3])
    photo = Image.open(PUBLIC / "products" / "catalog-003-1.webp").convert("RGB")
    panel = cover(photo, 560, height)
    canvas.paste(panel, (width - 560, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((width - 560, 0, width - 552, height), fill=GOLD[:3])

    draw.text((64, 78), "GUANGZHOU · CHINA", font=ImageFont.truetype(SANS_BOLD, 22), fill=GOLD[:3])
    draw.text((64, 130), "Wholesale", font=ImageFont.truetype(SERIF, 78), fill=WHITE[:3])
    draw.text((64, 214), "Christmas trees", font=ImageFont.truetype(SERIF, 72), fill=WHITE[:3])
    draw.text((64, 300), "& decorations", font=ImageFont.truetype(SERIF, 72), fill=GOLD[:3])
    draw.text((64, 430), "Christmas Tree House", font=ImageFont.truetype(SANS_MED, 28), fill=WHITE[:3])
    draw.text(
        (64, 472),
        "Guangzhou Xiaoyu Import & Export Co., Ltd.",
        font=ImageFont.truetype(SANS, 22),
        fill=(210, 216, 224),
    )
    draw.text((64, 548), "yucorexmastree.com", font=ImageFont.truetype(SANS_BOLD, 24), fill=GOLD[:3])
    canvas.save(PUBLIC / "og-image.png", optimize=True)


def save_svg() -> None:
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#102039"/>
  <polygon points="16,4.5 20.5,12.8 11.5,12.8" fill="#d4a85a"/>
  <polygon points="16,9.6 23.7,19.2 8.3,19.2" fill="#d4a85a"/>
  <polygon points="16,14.7 26.9,25 5.1,25" fill="#d4a85a"/>
  <rect x="14.1" y="24.3" width="3.8" height="3.8" fill="#7a5630"/>
</svg>
"""
    (PUBLIC / "favicon.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    save_icons()
    save_og()
    save_svg()
    print("wrote favicon, app icons, and og-image.png")
