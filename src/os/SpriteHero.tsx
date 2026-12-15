import { useEffect, useRef } from 'react';
import type { LookTarget, SpriteManifest } from './spriteTypes';

/**
 * Héros « frames » : une planche horizontale d'images d'un personnage animé.
 * La position du curseur choisit la frame à afficher ; un ressort amorti lisse le mouvement
 * et fond la frame suivante par-dessus pour que le mouvement paraisse continu.
 */
export default function SpriteHero({
  manifest,
  src,
  target,
  animate = true,
}: {
  manifest: SpriteManifest;
  src: string;
  target: React.RefObject<LookTarget>;
  animate?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { frames, frameWidth: fw, frameHeight: fh, idle, blink = [] } = manifest;
    canvas.width = fw;
    canvas.height = fh;

    const sheet = new Image();
    let ready = false;
    sheet.onload = () => {
      ready = true;
    };
    sheet.src = src;

    let pos = idle;
    let vel = 0;
    let raf = 0;
    let last = performance.now();
    let nextBlink = performance.now() + 2500 + Math.random() * 3000;
    let blinkUntil = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const x = animate ? target.current?.x ?? 0 : 0;
      const u = Math.max(-1, Math.min(1, x / 0.82)); // complètement tourné avant le bord
      const e = Math.sign(u) * (1 - (1 - Math.abs(u)) ** 1.6);
      const goal = e < 0 ? idle + e * idle : idle + e * (frames - 1 - idle);

      // ressort critiquement amorti : vif en suivant, plus lent au retour
      const following = Math.abs(x) > 0.02;
      const k = following ? 170 : 55;
      const c = 2 * Math.sqrt(k);
      vel += (k * (goal - pos) - c * vel) * dt;
      pos += vel * dt;
      pos = Math.max(0, Math.min(frames - 1, pos));

      if (ready) {
        ctx.clearRect(0, 0, fw, fh);
        // clignement au repos : on affiche une frame « yeux fermés » quelques instants
        const resting = Math.abs(pos - idle) < 0.6;
        if (resting && blink.length && now > nextBlink) {
          blinkUntil = now + 140;
          nextBlink = now + 2500 + Math.random() * 3500;
        }
        if (resting && now < blinkUntil && blink.length) {
          ctx.drawImage(sheet, blink[0] * fw, 0, fw, fh, 0, 0, fw, fh);
        } else {
          const i = Math.floor(pos);
          const f = pos - i;
          ctx.drawImage(sheet, i * fw, 0, fw, fh, 0, 0, fw, fh);
          if (f > 0.005 && i + 1 < frames) {
            ctx.globalAlpha = f;
            ctx.drawImage(sheet, (i + 1) * fw, 0, fw, fh, 0, 0, fw, fh);
            ctx.globalAlpha = 1;
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [manifest, src, target, animate]);

  return <canvas ref={canvasRef} className="h-full w-full object-contain object-bottom" aria-hidden />;
}
