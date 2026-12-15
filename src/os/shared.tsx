/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts';
import { useLabels } from './labels';
import type { LucideIcon } from 'lucide-react';
import type { AppDef } from './AppContents';

/** Heure courante, rafraîchie chaque seconde. */
export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Vrai quand la largeur de l'écran correspond à la requête média. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    onChange();
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** Titre localisé d'une app. */
export function useAppTitle(app: AppDef) {
  const { t, language } = useLanguage();
  const L = useLabels(language);
  return app.id === 'settings' ? L.settings : t(app.navKey);
}

interface IconTileProps {
  icon: LucideIcon;
  /** [couleur claire en haut à gauche, couleur foncée en bas à droite] */
  colors: [string, string];
  className?: string;
  iconSize?: number;
}

/**
 * Icône d'app moderne : forme « squircle », dégradé doux, reflet en verre sur le haut,
 * liseré clair et ombre teintée de la couleur de l'icône.
 */
export function IconTile({ icon: Icon, colors: [light, dark], className = '', iconSize = 24 }: IconTileProps) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-[30%] text-white ${className}`}
      style={{
        background: `linear-gradient(150deg, ${light} 0%, ${dark} 100%)`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -2px 4px rgba(0,0,0,0.10), 0 8px 18px -6px ${dark}aa, 0 2px 4px -1px rgba(0,0,0,0.12)`,
      }}
    >
      {/* reflet « verre » sur la moitié haute */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-b-[45%]"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.42), rgba(255,255,255,0))' }}
      />
      <Icon size={iconSize} strokeWidth={1.9} className="relative drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.22)]" />
    </span>
  );
}

export function AppIcon({ app, className = '', iconSize = 24 }: { app: AppDef; className?: string; iconSize?: number }) {
  return <IconTile icon={app.icon} colors={app.colors} className={className} iconSize={iconSize} />;
}

/** Couleurs des icônes de liens (CV, GitHub, LinkedIn) dans le même style. */
export const linkTileColors = {
  cv: ['#9fd2ff', '#2f7fe6'] as [string, string],
  github: ['#555b66', '#16181d'] as [string, string],
  linkedin: ['#5fb1f2', '#0a5fb8'] as [string, string],
};

/** Fond d'écran : crème chaud avec de grandes taches pastel très douces. */
export function Wallpaper() {
  return (
    <div aria-hidden className="absolute inset-0 -z-0 overflow-hidden bg-[#faf6f2] dark:bg-[#1a1615]">
      <div className="absolute -left-40 -top-48 h-[640px] w-[640px] rounded-full bg-[#ffd6c9]/60 blur-3xl dark:bg-[#5a2f33]/40" />
      <div className="absolute -right-48 top-1/4 h-[560px] w-[560px] rounded-full bg-[#ffc4c4]/40 blur-3xl dark:bg-[#6b3043]/30" />
      <div className="absolute -bottom-56 left-1/3 h-[600px] w-[600px] rounded-full bg-[#cfe9e5]/60 blur-3xl dark:bg-[#1f4a4a]/30" />
    </div>
  );
}
