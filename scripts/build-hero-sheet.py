#!/usr/bin/env python3
"""
Construit la « planche de frames » du héros qui suit le curseur.

Entrée : un dossier d'images (PNG/JPG/WebP, ordre alphabétique = ordre de l'animation)
         OU une vidéo (.mp4/.mov/.webm) si `ffmpeg` est installé.
         L'animation doit partir de « regard au centre », tourner d'un côté, puis de l'autre,
         et revenir au centre (caméra fixe).

Sortie : public/hero/sheet.webp  (toutes les frames côte à côte, largeur max 16383 px)
         public/hero/manifest.json  { frames, frameWidth, frameHeight, idle, blink }

Usage :
  python scripts/build-hero-sheet.py <dossier_ou_video> [--frames 33] [--height 496]
        [--idle N] [--flip] [--keep-bg] [--blink 31,32]

  --frames   nombre de frames conservées (réparties régulièrement sur le dossier), 33 par défaut
  --height   hauteur d'une frame en pixels (la largeur suit le ratio)
  --idle     index (dans la planche finale) de la frame « regard au centre ». Par défaut : milieu.
  --flip     inverse le sens gauche/droite si le personnage regarde du mauvais côté
  --keep-bg  garde le fond tel quel (sinon le fond blanc relié aux bords devient transparent)
  --blink    index (dans la planche) des frames « yeux fermés » utilisées pour le clignement idle

Dépendances : pip install pillow numpy
"""
import argparse
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

MAX_SHEET_WIDTH = 16383  # limite d'une dimension d'image dans les navigateurs
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "hero"


def load_frames(src: Path) -> list[Path]:
    exts = {".png", ".jpg", ".jpeg", ".webp"}
    if src.is_dir():
        files = sorted(p for p in src.iterdir() if p.suffix.lower() in exts)
        if not files:
            sys.exit(f"Aucune image dans {src}")
        return files
    if src.suffix.lower() in {".mp4", ".mov", ".webm", ".mkv"}:
        if not shutil.which("ffmpeg"):
            sys.exit("ffmpeg est introuvable : exporte d'abord les frames dans un dossier, puis passe ce dossier au script.")
        tmp = Path(tempfile.mkdtemp(prefix="hero-frames-"))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(src), "-start_number", "0", str(tmp / "%04d.png")], check=True)
        return sorted(tmp.glob("*.png"))
    sys.exit("L'entrée doit être un dossier d'images ou une vidéo.")


def remove_edge_white(img: Image.Image, tol: int = 18) -> Image.Image:
    """Rend transparent le fond blanc relié aux bords (la chemise blanche, elle, reste intacte)."""
    rgba = np.array(img.convert("RGBA"))
    h, w = rgba.shape[:2]
    near_white = (rgba[..., :3] >= 255 - tol).all(axis=-1)
    bg = np.zeros((h, w), dtype=bool)
    stack = [(0, x) for x in range(w)] + [(h - 1, x) for x in range(w)] + [(y, 0) for y in range(h)] + [(y, w - 1) for y in range(h)]
    while stack:
        y, x = stack.pop()
        if y < 0 or x < 0 or y >= h or x >= w or bg[y, x] or not near_white[y, x]:
            continue
        bg[y, x] = True
        stack.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    rgba[bg, 3] = 0
    return Image.fromarray(rgba, "RGBA")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source")
    ap.add_argument("--frames", type=int, default=33)
    ap.add_argument("--height", type=int, default=496)
    ap.add_argument("--idle", type=int)
    ap.add_argument("--flip", action="store_true")
    ap.add_argument("--keep-bg", action="store_true")
    ap.add_argument("--blink", default="")
    args = ap.parse_args()

    files = load_frames(Path(args.source))
    count = min(args.frames, len(files))
    picks = np.linspace(0, len(files) - 1, count).round().astype(int)

    first = Image.open(files[0])
    height = args.height
    width = round(first.width * height / first.height)
    if width * count > MAX_SHEET_WIDTH:
        count = MAX_SHEET_WIDTH // width
        picks = np.linspace(0, len(files) - 1, count).round().astype(int)
        print(f"Planche trop large : réduite à {count} frames.")

    frames = []
    for i in picks:
        src_im = Image.open(files[i])
        if src_im.mode in ("RGBA", "LA") or "transparency" in src_im.info:
            # frames déjà détourées : on garde leur transparence telle quelle
            frames.append(src_im.convert("RGBA").resize((width, height), Image.LANCZOS))
            continue
        im = src_im.convert("RGB").resize((width, height), Image.LANCZOS)
        frames.append(im if args.keep_bg else remove_edge_white(im))
    if args.flip:
        frames = frames[::-1]

    sheet = Image.new("RGBA", (width * count, height), (0, 0, 0, 0))
    for n, im in enumerate(frames):
        sheet.paste(im, (n * width, 0))

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sheet.save(OUT_DIR / "sheet.webp", "WEBP", quality=88, method=6)
    blink = [int(b) for b in args.blink.split(",") if b.strip()]
    manifest = {
        "frames": count,
        "frameWidth": width,
        "frameHeight": height,
        "idle": args.idle if args.idle is not None else count // 2,
        "blink": blink,
    }
    (OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    size_kb = (OUT_DIR / "sheet.webp").stat().st_size // 1024
    print(f"OK : {count} frames de {width}x{height} -> {OUT_DIR / 'sheet.webp'} ({size_kb} Ko)")
    print(f"Frame au centre (idle) : {manifest['idle']}")


if __name__ == "__main__":
    main()
