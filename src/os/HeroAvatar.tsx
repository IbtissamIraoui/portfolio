import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts';
import { pick } from './AppContents';
import type { LookTarget } from './spriteTypes';
import { isManifest, type SpriteManifest } from './spriteTypes';

const SpriteHero = lazy(() => import('./SpriteHero'));

type Look = 'follow' | 'left' | 'center' | 'right';

interface HeroAvatarProps {
  /** `desktop` : suit le curseur. `mobile` : suit le doigt (toucher à gauche / à droite). */
  mode?: 'desktop' | 'mobile';
  className?: string;
}

/**
 * « Cursor following hero » : le personnage tourne la tête et les yeux vers le curseur.
 * Si une planche de frames existe dans public/hero (voir scripts/build-hero-sheet.py), elle est utilisée ;
 * sinon on affiche l'avatar 3D.
 */
export default function HeroAvatar({ mode = 'desktop', className = '' }: HeroAvatarProps) {
  const { language } = useLanguage();
  const boxRef = useRef<HTMLDivElement>(null);
  const target = useRef<LookTarget>({ x: 0, y: 0 });
  const lookRef = useRef<Look>('follow');
  const [look, setLook] = useState<Look>('follow');
  const [sprite, setSprite] = useState<SpriteManifest | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    let cancelled = false;
    fetch('/hero/manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (!cancelled && isManifest(m)) setSprite(m);
      })
      .catch(() => undefined)
      .finally(() => !cancelled && setLoaded(true));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    lookRef.current = look;
    if (look === 'follow') target.current = { x: 0, y: 0 };
    if (look === 'left') target.current = { x: -1, y: 0 };
    if (look === 'center') target.current = { x: 0, y: 0 };
    if (look === 'right') target.current = { x: 1, y: 0 };
  }, [look]);

  // Bureau : le regard suit le curseur sur toute la page
  useEffect(() => {
    if (reduced || mode !== 'desktop') return;
    const onMove = (e: PointerEvent) => {
      if (lookRef.current !== 'follow' || !boxRef.current) return;
      const r = boxRef.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.3);
      target.current = {
        x: Math.max(-1, Math.min(1, dx / 520)),
        y: Math.max(-1, Math.min(1, dy / 380)),
      };
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced, mode]);

  // Mobile : on touche à gauche ou à droite du personnage
  const onTouch = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 'mobile' || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 0 };
  };
  const onTouchEnd = () => {
    if (mode === 'mobile') window.setTimeout(() => (target.current = { x: 0, y: 0 }), 900);
  };

  const pills: { id: Exclude<Look, 'follow'>; label: string }[] = [
    { id: 'left', label: pick(language, 'Gauche', 'Left', 'يسار') },
    { id: 'center', label: pick(language, 'Centre', 'Center', 'وسط') },
    { id: 'right', label: pick(language, 'Droite', 'Right', 'يمين') },
  ];

  return (
    <div className={className}>
      <div
        ref={boxRef}
        onPointerDown={onTouch}
        onPointerMove={mode === 'mobile' ? onTouch : undefined}
        onPointerUp={onTouchEnd}
        className={`h-full w-full ${mode === 'mobile' ? 'touch-pan-y' : ''}`}
      >
        <Suspense fallback={null}>
          {sprite ? (
            <SpriteHero manifest={sprite} src="/hero/sheet.webp" target={target} animate={!reduced} />
          ) : (
            loaded && <img src="/avatar.png" alt="" className="mx-auto mt-10 h-48 w-48 rounded-full" />
          )}
        </Suspense>
      </div>

      {mode === 'desktop' && (
        <div className="absolute -right-24 bottom-28 flex items-center gap-1.5" role="group" aria-label={pick(language, 'Direction du regard', 'Gaze direction', 'اتجاه النظر')}>
          <span className="rounded-full bg-white/80 px-2 py-1 font-['DM_Mono',monospace] text-[10px] uppercase tracking-[0.12em] text-[#b5655d] shadow-sm">
            {pick(language, 'Regard :', 'Look:', 'النظر:')}
          </span>
          {pills.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setLook((cur) => (cur === p.id ? 'follow' : p.id))}
              aria-pressed={look === p.id}
              className={`pointer-events-auto rounded-full px-3 py-1 font-['DM_Mono',monospace] text-[11px] font-medium shadow-sm transition ${
                look === p.id ? 'bg-[#e8918f] text-white' : 'bg-white/90 text-gray-700 hover:bg-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
