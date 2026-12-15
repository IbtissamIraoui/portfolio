#!/usr/bin/env python3
"""
Génère les frames « la tête se tourne » à partir d'un avatar plat (public/avatar.png).

Principe : pour chaque frame, on déplace l'image horizontalement avec un champ de déformation :
  - le haut de l'image (tête, hijab) bouge plus que le bas (buste) -> la tête pivote sur le cou
  - le visage (yeux, nez, bouche) bouge plus que le contour du hijab -> effet de profondeur
  - la tête est légèrement écrasée en largeur quand elle se tourne
Frame 0 = regard tout à gauche, frame du milieu = de face, dernière = tout à droite.

Usage :
  python scripts/avatar-to-frames.py <dossier_de_sortie> [--frames 33] [--src public/avatar.png]
Puis :
  python scripts/build-hero-sheet.py <dossier_de_sortie> --frames 33 --height 400 --idle 16

Si tu génères un vrai personnage animé (vidéo IA), saute ce script et passe directement
les frames de la vidéo à build-hero-sheet.py.
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image


def smoothstep(a: np.ndarray) -> np.ndarray:
    a = np.clip(a, 0.0, 1.0)
    return a * a * (3 - 2 * a)


def bilinear(img: np.ndarray, xs: np.ndarray, ys: np.ndarray) -> np.ndarray:
    h, w = img.shape[:2]
    # hors image : blanc (le fond blanc devient transparent ensuite)
    inside = (xs >= 0) & (xs <= w - 1) & (ys >= 0) & (ys <= h - 1)
    x0 = np.clip(np.floor(xs).astype(int), 0, w - 2)
    y0 = np.clip(np.floor(ys).astype(int), 0, h - 2)
    fx = (np.clip(xs, 0, w - 1) - x0)[..., None]
    fy = (np.clip(ys, 0, h - 1) - y0)[..., None]
    top = img[y0, x0] * (1 - fx) + img[y0, x0 + 1] * fx
    bot = img[y0 + 1, x0] * (1 - fx) + img[y0 + 1, x0 + 1] * fx
    out = top * (1 - fy) + bot * fy
    out[~inside] = 255.0
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--frames", type=int, default=33)
    ap.add_argument("--src", default="public/avatar.png")
    args = ap.parse_args()

    src = np.array(Image.open(args.src).convert("RGB"), dtype=np.float64)
    h, w = src.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float64)

    cx = w / 2
    neck = 0.70 * h  # ligne du cou : en dessous, le buste ne bouge presque pas
    wy = 1 - smoothstep((yy - (neck - 0.06 * h)) / (0.14 * h))  # 1 pour la tête, 0 pour le buste
    face_c = (0.50 * w, 0.43 * h)
    g = np.exp(-(((xx - face_c[0]) / (0.28 * w)) ** 2 + ((yy - face_c[1]) / (0.28 * h)) ** 2))

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    n = args.frames
    for i in range(n):
        t = (i - (n - 1) / 2) / ((n - 1) / 2)  # -1 … 1
        shift = t * (0.035 * w * wy + 0.055 * w * wy * g)
        squash = 1 - (1 - (1 - 0.06 * abs(t))) * wy  # écrasement horizontal de la tête
        xs = cx + (xx - cx - shift) / squash
        # petit mouvement vertical : la tête s'incline légèrement vers le côté regardé
        ys = yy + t * 0.01 * h * wy * ((xx - cx) / (0.5 * w))
        frame = bilinear(src, xs, ys)
        Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8), "RGB").save(out_dir / f"{i:03d}.png")
    print(f"{n} frames écrites dans {out_dir}")


if __name__ == "__main__":
    main()
