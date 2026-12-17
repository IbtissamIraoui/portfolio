import { useEffect, useRef, useState } from 'react';
import { motion, useDragControls, useMotionValue } from 'framer-motion';
import { FileDown, Github, Linkedin, Moon, Sun } from 'lucide-react';
import config from '../config';
import { useLanguage, useTheme, type Language } from '../contexts';
import { useLabels } from './labels';
import { apps, contents, type AppDef, type AppId } from './AppContents';
import Landing from './Landing';
import { Wallpaper, useClock, useAppTitle, AppIcon, IconTile, linkTileColors } from './shared';

interface WinState {
  id: AppId;
  minimized: boolean;
  pos: { x: number; y: number };
}

function MenuBar({ activeTitle }: { activeTitle: string }) {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const now = useClock();
  const langs: Language[] = ['fr', 'en', 'ar'];

  const time = now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString(language, { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <header className="absolute inset-x-0 top-0 z-[2000] flex h-7 items-center justify-between bg-white/55 dark:bg-black/40 px-4 text-[13px] text-gray-900 dark:text-white backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <span className="font-bold">{config.name.split(' ')[0]}</span>
        <span className="font-semibold">{activeTitle}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex gap-1" role="group" aria-label="Language">
          {langs.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLanguage(l)}
              aria-pressed={language === l}
              className={`rounded px-1.5 text-[11px] font-semibold uppercase ${language === l ? 'bg-black/10 dark:bg-white/25' : 'opacity-70 hover:opacity-100'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <button type="button" onClick={toggleTheme} aria-label="Theme" className="opacity-80 hover:opacity-100">
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        <span className="tabular-nums">
          {date} {time}
        </span>
      </div>
    </header>
  );
}

interface WindowProps {
  app: AppDef;
  state: WinState;
  z: number;
  focused: boolean;
  bounds: React.RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
}

function Window({ app, state, z, focused, bounds, onFocus, onClose, onMinimize }: WindowProps) {
  const { language } = useLanguage();
  const L = useLabels(language);
  const title = useAppTitle(app);
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [maximized, setMaximized] = useState(false);
  const Content = contents[app.id];

  const toggleMax = () => {
    x.set(0);
    y.set(0);
    setMaximized((m) => !m);
  };

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      onPointerDown={onFocus}
      drag={!maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={bounds}
      style={{
        x,
        y,
        zIndex: z,
        transformPerspective: 1400,
        left: maximized ? 0 : state.pos.x,
        top: maximized ? 0 : state.pos.y,
        width: maximized ? '100%' : Math.max(320, Math.min(app.size.w, window.innerWidth - state.pos.x - 12)),
        height: maximized ? '100%' : Math.min(app.size.h, window.innerHeight - 140),
      }}
      initial={{ opacity: 0, scale: 0.9, rotateX: 24, rotateY: -8 }}
      animate={state.minimized ? { opacity: 0, scale: 0.5, rotateX: -50, pointerEvents: 'none' } : { opacity: 1, scale: 1, rotateX: 0, rotateY: 0, pointerEvents: 'auto' }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`absolute flex flex-col overflow-hidden rounded-xl border border-black/10 dark:border-white/15 backdrop-blur-2xl ${
        focused
          ? 'bg-[#f5f5f7]/[0.97] dark:bg-[#1e1e22]/[0.97] shadow-[0_24px_70px_rgba(0,0,0,0.35)]'
          : 'bg-[#f5f5f7]/90 dark:bg-[#1e1e22]/90 shadow-[0_10px_30px_rgba(0,0,0,0.2)]'
      }`}
    >
      <div
        className="flex h-11 shrink-0 cursor-grab select-none items-center border-b border-black/5 dark:border-white/10 px-3 active:cursor-grabbing"
        onPointerDown={(e) => !maximized && controls.start(e)}
        onDoubleClick={toggleMax}
      >
        <div className="group flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" onClick={onClose} aria-label={L.close} className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
          <button type="button" onClick={onMinimize} aria-label={L.minimize} className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
          <button type="button" onClick={toggleMax} aria-label={L.maximize} className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
        </div>
        <span className="pointer-events-none flex-1 text-center text-sm font-semibold text-gray-700 dark:text-gray-200">{title}</span>
        <span className="w-11" aria-hidden />
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        <Content />
      </div>
    </motion.section>
  );
}

function Dock({ open, onLaunch }: { open: Map<AppId, WinState>; onLaunch: (id: AppId) => void }) {
  const { language } = useLanguage();
  const L = useLabels(language);

  const ext = 'transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110';

  return (
    <nav
      aria-label="Dock"
      className="absolute bottom-3 left-1/2 z-[2000] flex -translate-x-1/2 items-end gap-2 rounded-2xl border border-white/70 bg-white/55 dark:border-white/15 dark:bg-white/10 px-3 py-2 shadow-lg backdrop-blur-2xl"
    >
      {apps.map((app) => (
        <DockItem key={app.id} app={app} isOpen={open.has(app.id)} onClick={() => onLaunch(app.id)} />
      ))}
      <span className="mx-1 h-10 w-px self-center bg-white/40" aria-hidden />
      <a href={config.cvLink} download aria-label={L.cv} title={L.cv} className={ext}>
        <IconTile icon={FileDown} colors={linkTileColors.cv} className="h-12 w-12" iconSize={22} />
      </a>
      <a href={config.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={ext}>
        <IconTile icon={Github} colors={linkTileColors.github} className="h-12 w-12" iconSize={22} />
      </a>
      <a href={config.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className={ext}>
        <IconTile icon={Linkedin} colors={linkTileColors.linkedin} className="h-12 w-12" iconSize={22} />
      </a>
    </nav>
  );
}

function DockItem({ app, isOpen, onClick }: { app: AppDef; isOpen: boolean; onClick: () => void }) {
  const title = useAppTitle(app);
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={onClick}
        aria-label={title}
        title={title}
        className="transition-transform duration-200 [transform-style:preserve-3d] hover:-translate-y-2 hover:scale-125 hover:[transform:perspective(400px)_translateY(-8px)_scale(1.25)_rotateX(-14deg)]"
      >
        <AppIcon app={app} className="h-12 w-12" iconSize={24} />
      </button>
      <span className={`absolute -bottom-1.5 h-1 w-1 rounded-full bg-gray-800 dark:bg-white ${isOpen ? 'opacity-80' : 'opacity-0'}`} />
    </div>
  );
}

export default function Desktop() {
  const bounds = useRef<HTMLDivElement>(null);
  // `order` : le dernier élément est la fenêtre au premier plan.
  const [order, setOrder] = useState<AppId[]>([]);
  const [wins, setWins] = useState<Map<AppId, WinState>>(() => new Map());

  const focus = (id: AppId) => setOrder((o) => [...o.filter((i) => i !== id), id]);

  const launch = (id: AppId) => {
    setWins((prev) => {
      const next = new Map(prev);
      const existing = next.get(id);
      if (existing) {
        next.set(id, { ...existing, minimized: false });
      } else {
        const n = next.size;
        next.set(id, { id, minimized: false, pos: { x: 90 + n * 34, y: 50 + n * 28 } });
      }
      return next;
    });
    focus(id);
  };

  const close = (id: AppId) => {
    setWins((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    setOrder((o) => o.filter((i) => i !== id));
  };

  const minimize = (id: AppId) =>
    setWins((prev) => {
      const next = new Map(prev);
      const w = next.get(id);
      if (w) next.set(id, { ...w, minimized: true });
      return next;
    });

  // Fenêtre active = la plus haute non réduite
  const activeId = [...order].reverse().find((id) => wins.get(id) && !wins.get(id)!.minimized);
  const activeApp = apps.find((a) => a.id === activeId);
  const { language } = useLanguage();
  const L = useLabels(language);
  const activeTitleRaw = useAppTitle(activeApp ?? apps[0]);
  const activeTitle = activeApp ? activeTitleRaw : L.greeting;

  // Raccourci : Échap ferme la fenêtre active
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeId) close(activeId);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId]);

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Wallpaper />
      <Landing onLaunch={launch} />
      <MenuBar activeTitle={activeTitle} />
      <div ref={bounds} className="absolute inset-x-0 bottom-0 top-7">
        {order.map((id, i) => {
          const app = apps.find((a) => a.id === id)!;
          const state = wins.get(id)!;
          return (
            <Window
              key={id}
              app={app}
              state={state}
              z={10 + i}
              focused={id === activeId}
              bounds={bounds}
              onFocus={() => focus(id)}
              onClose={() => close(id)}
              onMinimize={() => minimize(id)}
            />
          );
        })}
      </div>
      <Dock open={wins} onLaunch={launch} />
    </div>
  );
}
