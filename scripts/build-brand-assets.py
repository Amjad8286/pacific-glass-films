#!/usr/bin/env python3
"""
Derives every logo file the site uses from the one master artwork.

    python3 scripts/build-brand-assets.py

Master: src/assets/brand/logo-source.png — the supplied logo, 958x962, set on
pure black (#000). Because the ground is pure black, each mark is lifted off it
by un-multiplying against black (alpha = brightest channel, colour = rgb /
alpha). Composited back over black that reproduces the artwork exactly, and over
the site's near-black surfaces it is indistinguishable — so the transparent
marks are for DARK backgrounds only. Do not place them on light surfaces.

Outputs (re-run after replacing the master; crop boxes below assume its layout):
  src/assets/brand/pg-mark.webp    PG monogram + skyline, transparent — header, footer
  src/assets/brand/pg-letters.png  PG letters only, transparent — app icons
  src/assets/brand/lockup.png      monogram + PACIFIC / GLASS FILMS, transparent — share card
  src/assets/brand/lockup.ts       the same PNG as a data URI, imported by opengraph-image.tsx
  src/app/icon.png                 64x64 favicon (rounded black tile)
  src/app/apple-icon.png           180x180 home-screen icon (full-bleed black)
  public/favicon.ico               16/32/48 raster fallback

Requires Pillow with WebP support.
"""
from __future__ import annotations

import base64
import colorsys
from collections import deque
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "src" / "assets" / "brand"
MASTER = BRAND / "logo-source.png"

# Layout of the master artwork, in source pixels.
MONOGRAM_BOX = (215, 97, 825, 453)   # PG letters, skyline and swoosh
LETTERS_BOX = (218, 100, 612, 452)   # PG letters before the skyline is removed
SKYLINE_FROM_X = 536                 # right of this, only gold (the P's bowl) and the G's edge survive
G_RIGHT_EDGE_X = 564
# Monogram and wordmark, down to just below GLASS FILMS. The lines beneath —
# "Glass Films & Interior Solutions" and the icon row's "Blinds & Wallpapers" —
# are left out of the share card: the registered name is "Interior Solution"
# and wallpaper is not a service on the site.
LOCKUP_BOX = (60, 80, 898, 650)

INK = (7, 7, 8)


def black_to_alpha(img: Image.Image, floor: int = 10) -> Image.Image:
    """Lift artwork off a pure black ground. `floor` swallows JPEG-ish noise."""
    img = img.convert("RGB")
    out = Image.new("RGBA", img.size)
    src, dst = img.load(), out.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b = src[x, y]
            m = max(r, g, b)
            if m <= floor:
                dst[x, y] = (0, 0, 0, 0)
                continue
            a = (m - floor) / (255 - floor)
            k = 255.0 / m
            dst[x, y] = (min(255, round(r * k)), min(255, round(g * k)), min(255, round(b * k)), round(a * 255))
    return out


def trim(img: Image.Image, pad: int = 4) -> Image.Image:
    x0, y0, x1, y1 = img.getbbox()
    return img.crop((max(0, x0 - pad), max(0, y0 - pad), min(img.width, x1 + pad), min(img.height, y1 + pad)))


def is_gold(r: int, g: int, b: int) -> bool:
    h, s, _ = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return 22 <= h * 360 <= 62 and s > 0.28


def is_chrome(r: int, g: int, b: int) -> bool:
    _, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return s < 0.16 and v > 0.25


def letters_only(src: Image.Image) -> Image.Image:
    """The P and G without the skyline or the swoosh beneath them."""
    x_off, y_off = LETTERS_BOX[0], LETTERS_BOX[1]
    crop = src.crop(LETTERS_BOX).copy()
    px = crop.load()
    w, h = crop.size

    # 1) Drop the skyline: right of the G, keep only gold (the P's bowl).
    for y in range(h):
        for x in range(w):
            sx = x + x_off
            r, g, b = px[x, y]
            if sx > SKYLINE_FROM_X and not (is_gold(r, g, b) or (is_chrome(r, g, b) and sx <= G_RIGHT_EDGE_X)):
                px[x, y] = (0, 0, 0)

    # 2) The swoosh is separated from the letters by a dark gap, so it is its
    #    own connected component. Keep only components that reach the top half.
    visible = [[max(px[x, y]) > 60 for x in range(w)] for y in range(h)]
    seen = [[False] * w for _ in range(h)]
    keep = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if not visible[y][x] or seen[y][x]:
                continue
            queue, comp = deque([(x, y)]), []
            seen[y][x] = True
            while queue:
                cx, cy = queue.popleft()
                comp.append((cx, cy))
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        nx, ny = cx + dx, cy + dy
                        if 0 <= nx < w and 0 <= ny < h and visible[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True
                            queue.append((nx, ny))
            if min(p[1] for p in comp) + y_off < 380 and len(comp) > 200:
                for cx, cy in comp:
                    keep[cy][cx] = True

    # 3) Clear everything else, keeping the dim anti-aliased fringe that hugs
    #    a kept pixel so edges stay smooth.
    for y in range(h):
        for x in range(w):
            if keep[y][x]:
                continue
            near = any(
                0 <= x + dx < w and 0 <= y + dy < h and keep[y + dy][x + dx]
                for dx in (-1, 0, 1)
                for dy in (-1, 0, 1)
            )
            if not near or max(px[x, y]) > 60:
                px[x, y] = (0, 0, 0)

    return trim(black_to_alpha(crop))


def tile(letters: Image.Image, size: int, pad: float, radius: float) -> Image.Image:
    """Letters centred on a black tile. radius=0 gives a full-bleed square."""
    base = Image.new("RGBA", (size, size), INK + (255,))
    inner = round(size * (1 - 2 * pad))
    mark = letters.copy()
    mark.thumbnail((inner, inner), Image.LANCZOS)
    base.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    if radius <= 0:
        return base
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=round(size * radius), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(base, (0, 0), mask)
    return out


def write_lockup_module() -> None:
    """Cloudflare Workers have no filesystem, so the share card imports the bytes."""
    data = base64.b64encode((BRAND / "lockup.png").read_bytes()).decode()
    (BRAND / "lockup.ts").write_text(
        "// Generated from lockup.png by scripts/build-brand-assets.py. Do not edit.\n"
        f'export const lockup = "data:image/png;base64,{data}";\n'
    )


def main() -> None:
    src = Image.open(MASTER).convert("RGB")

    mark = trim(black_to_alpha(src.crop(MONOGRAM_BOX)))
    # 240px tall covers the largest use (the footer at ~96px) at 2.5x.
    mark = mark.resize((round(mark.width * 240 / mark.height), 240), Image.LANCZOS)
    mark.save(BRAND / "pg-mark.webp", "WEBP", quality=90, method=6)

    letters = letters_only(src)
    letters.save(BRAND / "pg-letters.png", optimize=True)

    lockup = trim(black_to_alpha(src.crop(LOCKUP_BOX)))
    lockup.save(BRAND / "lockup.png", optimize=True)
    write_lockup_module()

    tile(letters, 64, pad=0.12, radius=0.22).save(ROOT / "src" / "app" / "icon.png", optimize=True)
    tile(letters, 180, pad=0.16, radius=0).convert("RGB").save(ROOT / "src" / "app" / "apple-icon.png", optimize=True)

    ico = tile(letters, 256, pad=0.1, radius=0.2)
    ico.save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

    for p in [BRAND / "pg-mark.webp", BRAND / "pg-letters.png", BRAND / "lockup.png",
              ROOT / "src/app/icon.png", ROOT / "src/app/apple-icon.png", ROOT / "public/favicon.ico"]:
        print(f"{p.relative_to(ROOT)}  {p.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
