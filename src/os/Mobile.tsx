import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Download, Github, Linkedin, MapPin, Moon, Sun } from 'lucide-react';
import config from '../config';
import { useLanguage, useTheme } from '../contexts';
import { useLabels } from './labels';
import Tilt from './Tilt';
import HeroAvatar from './HeroAvatar';
import { apps, contents, pick, type AppDef, type AppId } from './AppContents';
import { AppIcon, IconTile, Wallpaper, linkTileColors, useAppTitle, useClock } from './shared';

const widget =
  'rounded-3xl border border-white/30 bg-white/45 dark:bg-white/10 p-4 text-gray-900 dark:text-white backdrop-blur-2xl shadow-lg';

function StatusBar() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const now = useClock();
  const next = { fr: 'en', en: 'ar', ar: 'fr' } as const;
  return (
    <div className="flex h-11 items-center justify-between px-6 text-sm font-semibold text-gray-900 dark:text-white">
      <span className="tabular-nums">{now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}</span>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setLanguage(next[language])} className="rounded-full bg-black/10 dark:bg-white/20 px-2 py-0.5 text-[11px] font-bold uppercase" aria-label="Language">
          {language}
        </button>
        <button type="button" onClick={toggleTheme} aria-label="Theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </div>
  );
}

function MobileHero() {
  const { language } = useLanguage();
  const first = config.name.split(' ')[0];
  return (
    <section className="relative mb-3 px-6 text-[#2f2a28] dark:text-[#f3ece8]">
      <h1 className="font-['Pacifico',cursive] text-[2rem] leading-tight">
        {pick(language, 'Salut, je suis ', "Hi, I'm ", 'مرحبا، أنا ')}
        <span className="text-[#e9a49d]">{first}</span>.
      </h1>
      <p className="mt-1 font-['Instrument_Serif',serif] text-xl italic text-[#4a4340] dark:text-[#d9cfca]">
        {pick(language, 'Je conçois des applications fiables.', 'I build reliable applications.', 'أبني تطبيقات موثوقة.')}
      </p>
      <HeroAvatar mode="mobile" className="relative -mx-6 mt-2 h-[300px]" />
      <p className="relative z-10 mt-1 text-center font-['DM_Mono',monospace] text-[10px] uppercase tracking-[0.16em] text-[#c9786f]">
        {pick(language, 'Touche à gauche ou à droite', 'Tap left or right of her', 'المس يمين أو يسار الشخصية')}
      </p>
    </section>
  );
}

function Widgets() {
  const { language, t } = useLanguage();
  const L = useLabels(language);
  const now = useClock();

  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      <Tilt><div className={widget}>
        <p className="text-[11px] font-bold uppercase tracking-wide opacity-60">{L.widgetClock}</p>
        <p className="mt-2 text-4xl font-light tabular-nums">
          {now.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}
        </p>
        <p className="mt-1 text-xs opacity-70">{now.toLocaleDateString(language, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <p className="mt-3 flex items-center gap-1 text-xs opacity-70">
          <MapPin size={12} /> {config.location}
        </p>
      </div></Tilt>

      <Tilt className="h-full"><div className={`${widget} flex h-full flex-col`}>
        <p className="text-[11px] font-bold uppercase tracking-wide opacity-60">{L.widgetCv}</p>
        <p className="mt-2 text-sm font-semibold leading-snug">{t('hero.title')}</p>
        <a
          href={config.cvLink}
          download
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#007aff] px-3 py-2 text-xs font-semibold text-white"
        >
          <Download size={14} /> {t('hero.cta')}
        </a>
      </div></Tilt>

      <Tilt className="col-span-2"><div className={`${widget} flex items-center gap-4`}>
        <img src="/profile.jpg" alt={config.name} className="h-14 w-14 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide opacity-60">{L.widgetProfile}</p>
          <p className="font-bold">{config.name}</p>
          <p className="text-xs opacity-80">{t('hero.available')}</p>
        </div>
      </div></Tilt>
    </div>
  );
}

function HomeIcon({ app, onOpen, index }: { app: AppDef; onOpen: () => void; index: number }) {
  const title = useAppTitle(app);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, rotateX: -70, y: 30, scale: 0.7 }}
      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 + index * 0.07 }}
      whileTap={{ scale: 0.9, rotateX: 12 }}
      style={{ transformPerspective: 600 }}
      className="flex flex-col items-center gap-1.5">
      <AppIcon app={app} className="h-16 w-16" iconSize={30} />
      <span className="max-w-[5rem] break-words text-center text-[11px] font-medium leading-tight text-gray-800 dark:text-white">{title}</span>
    </motion.button>
  );
}

function DockButton({ app, onOpen }: { app: AppDef; onOpen: () => void }) {
  const title = useAppTitle(app);
  return (
    <button type="button" onClick={onOpen} aria-label={title} title={title} className="transition active:scale-95">
      <AppIcon app={app} className="h-14 w-14" iconSize={26} />
    </button>
  );
}

function Sheet({ app, onClose }: { app: AppDef; onClose: () => void }) {
  const title = useAppTitle(app);
  const Content = contents[app.id];
  return (
    <motion.div
      role="dialog"
      aria-label={title}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 320, damping: 34 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#f5f5f7] dark:bg-[#1c1c1e]"
    >
      <header className="flex h-14 shrink-0 items-center border-b border-black/10 dark:border-white/10 px-2">
        <button type="button" onClick={onClose} className="inline-flex items-center text-[#007aff]" aria-label="Back">
          <ChevronLeft size={26} />
        </button>
        <h2 className="flex-1 pe-8 text-center text-base font-semibold text-gray-900 dark:text-white">{title}</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-4 pb-10">
        <Content />
      </div>
    </motion.div>
  );
}

export default function Mobile() {
  const [openId, setOpenId] = useState<AppId | null>(null);
  const openApp = apps.find((a) => a.id === openId);
  const { language } = useLanguage();
  const L = useLabels(language);

  const dockApps = apps.filter((a) => ['about', 'projects', 'contact', 'settings'].includes(a.id));
  const gridApps = apps.filter((a) => a.id !== 'settings');

  return (
    <div className="relative min-h-[100dvh] overflow-hidden">
      <Wallpaper />
      <div className="relative z-10 flex min-h-[100dvh] flex-col pb-28">
        <StatusBar />
        <MobileHero />
        <Widgets />

        <div className="mt-6 grid grid-cols-4 gap-y-5 px-4">
          {gridApps.map((app, i) => (
            <HomeIcon key={app.id} app={app} index={i} onOpen={() => setOpenId(app.id)} />
          ))}
        </div>

        <nav
          aria-label="Dock"
          className="fixed inset-x-3 bottom-3 z-20 flex items-center justify-around rounded-[28px] border border-white/70 bg-white/60 dark:border-white/15 dark:bg-white/10 px-3 py-3 shadow-lg backdrop-blur-2xl"
        >
          {dockApps.map((app) => (
            <DockButton key={app.id} app={app} onOpen={() => setOpenId(app.id)} />
          ))}
          <a href={config.socials.github} target="_blank" rel="noopener noreferrer" aria-label={L.github} className="transition active:scale-95">
            <IconTile icon={Github} colors={linkTileColors.github} className="h-14 w-14" iconSize={26} />
          </a>
          <a href={config.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label={L.linkedin} className="transition active:scale-95">
            <IconTile icon={Linkedin} colors={linkTileColors.linkedin} className="h-14 w-14" iconSize={26} />
          </a>
        </nav>
      </div>

      <AnimatePresence>{openApp && <Sheet key={openApp.id} app={openApp} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </div>
  );
}
