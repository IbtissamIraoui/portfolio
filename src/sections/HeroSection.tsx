import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ChevronDown, Download, Mail, Rocket } from 'lucide-react';
import { config } from '../config';
import { useLanguage } from '../contexts';

/* -------------------------------------------------------------------------- */
/*  Données à personnaliser                                                    */
/* -------------------------------------------------------------------------- */

// [À COMPLÉTER] : ajoute l'URL de ton LinkedIn. Tant qu'elle est vide, l'icône est masquée.
const LINKEDIN_URL = 'https://www.linkedin.com/in/ibtissam-ira';
const GITHUB_URL = 'https://github.com/IbtissamIraoui';
const EMAIL = 'iraouiibtissam05@gmail.com';

// Un seul CV = simple bouton. Plusieurs CV = menu déroulant automatique.
// Exemple : { label: 'Full Stack', href: '/CV_Full_Stack.pdf' }, { label: 'IA', href: '/CV_IA.pdf' }
const cvOptions: CvOption[] = [{ label: 'CV', href: config.cvLink }];

/* -------------------------------------------------------------------------- */
/*  Icônes de marque (SVG inline, indépendantes de la version de lucide-react) */
/* -------------------------------------------------------------------------- */

const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GithubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const socials = [
  { label: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', href: GITHUB_URL, Icon: GithubIcon, external: true },
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: Mail, external: false },
].filter((s) => s.href);

/* -------------------------------------------------------------------------- */
/*  Données des animations d'arrière-plan                                      */
/* -------------------------------------------------------------------------- */

// Particules qui montent lentement (valeurs fixes : rendu identique à chaque chargement)
const particles = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  size: 4 + (i % 4) * 3,
  duration: 14 + (i % 5) * 3,
  delay: (i % 8) * 1.4,
  color: i % 3 === 0 ? 'bg-mint/70' : i % 3 === 1 ? 'bg-coral/50' : 'bg-coral-light/70',
}));

// Symboles de code qui flottent doucement
const codeTokens = [
  { text: '</>', top: '16%', left: '7%', duration: 9, delay: 0 },
  { text: '{ }', top: '30%', left: '88%', duration: 11, delay: 1 },
  { text: 'AI', top: '68%', left: '9%', duration: 10, delay: 2 },
  { text: 'SQL', top: '74%', left: '86%', duration: 12, delay: 0.5 },
  { text: '01', top: '12%', left: '78%', duration: 8, delay: 1.5 },
  { text: '#', top: '52%', left: '4%', duration: 13, delay: 3 },
];

/* -------------------------------------------------------------------------- */
/*  Bouton CV (simple ou menu déroulant)                                       */
/* -------------------------------------------------------------------------- */

interface CvOption {
  label: string;
  href: string;
}

interface CvButtonProps {
  options: CvOption[];
  label: string;
}

const buttonOutline =
  'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2 border-coral/60 text-coral dark:text-coral-light bg-white/40 dark:bg-gray-800/40 backdrop-blur hover:bg-coral hover:text-white hover:border-coral transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40';

const CvButton: React.FC<CvButtonProps> = ({ options, label }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (options.length === 1) {
    return (
      <a href={options[0].href} download className={buttonOutline}>
        <Download className="w-5 h-5" aria-hidden="true" />
        {label}
      </a>
    );
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={buttonOutline}
      >
        <Download className="w-5 h-5" aria-hidden="true" />
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-1/2 -translate-x-1/2 mt-2 min-w-full w-max z-20 rounded-2xl border border-coral/20 bg-white/95 dark:bg-gray-800/95 backdrop-blur shadow-xl p-1.5 text-start"
        >
          {options.map((opt) => (
            <li key={opt.href} role="none">
              <a
                role="menuitem"
                href={opt.href}
                download
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-gray-800 dark:text-gray-100 hover:bg-coral/15 focus:bg-coral/15 focus:outline-none"
              >
                {opt.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const reduce = !!useReducedMotion();

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  // image.png est dans le même dossier que ce fichier (helper Vite)
  const imageSrc = new URL('./image.png', import.meta.url).href;

  const [firstName, ...restName] = config.name.split(' ');

  /* ---- Position du pointeur (souris ou doigt), normalisée de -0.5 à 0.5 ---- */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 20, mass: 0.5 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // Parallaxe des blobs (chacun bouge à une vitesse différente)
  const blobAX = useTransform(sx, (v) => v * 80);
  const blobAY = useTransform(sy, (v) => v * 60);
  const blobBX = useTransform(sx, (v) => v * -60);
  const blobBY = useTransform(sy, (v) => v * -40);
  const blobCX = useTransform(sx, (v) => v * 110);
  const blobCY = useTransform(sy, (v) => v * -80);

  // Halo lumineux qui suit le pointeur
  const spotX = useTransform(sx, (v) => `${(v + 0.5) * 100}%`);
  const spotY = useTransform(sy, (v) => `${(v + 0.5) * 100}%`);

  /* ---- Animations d'entrée du contenu ---- */
  const container = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
      };
  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
      };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-gradient-to-b from-cream dark:from-gray-900 via-cream dark:via-gray-900 to-coral-light/20 dark:to-gray-800/50 transition-colors duration-300"
    >
      {/* ===================== ARRIÈRE-PLAN ANIMÉ ===================== */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 1. Grille qui défile, estompée vers les bords */}
        <motion.div
          className="absolute inset-0 opacity-60 dark:opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,164,164,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,164,164,0.18) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
          }}
          animate={reduce ? undefined : { backgroundPosition: ['0px 0px', '48px 48px'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />

        {/* 2. Blobs flous : parallaxe (externe) + flottement (interne) */}
        <motion.div style={{ x: blobAX, y: blobAY }} className="absolute top-16 right-[12%]">
          <motion.div
            className="w-96 h-96 rounded-full bg-mint/30 dark:bg-mint/15 blur-3xl"
            animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.div style={{ x: blobBX, y: blobBY }} className="absolute bottom-16 left-[10%]">
          <motion.div
            className="w-80 h-80 rounded-full bg-coral/20 dark:bg-coral/10 blur-3xl"
            animate={reduce ? undefined : { x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.div style={{ x: blobCX, y: blobCY }} className="absolute top-1/3 left-1/3">
          <motion.div
            className="w-56 h-56 rounded-full bg-coral-light/30 dark:bg-coral-light/10 blur-3xl"
            animate={reduce ? undefined : { x: [0, 30, -20, 0], y: [0, -20, 20, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* 3. Halo qui suit le pointeur */}
        {!reduce && (
          <motion.div
            className="absolute w-[480px] h-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: spotX,
              top: spotY,
              background:
                'radial-gradient(circle, rgba(255,164,164,0.22) 0%, rgba(186,223,219,0.10) 40%, transparent 70%)',
            }}
          />
        )}

        {/* 4. Symboles de code flottants */}
        {codeTokens.map((tok) => (
          <motion.span
            key={tok.text}
            className="absolute font-mono text-xl md:text-3xl font-bold text-coral/30 dark:text-coral/25 select-none"
            style={{ top: tok.top, left: tok.left }}
            animate={
              reduce
                ? undefined
                : { y: [0, -24, 0], rotate: [-6, 6, -6], opacity: [0.35, 0.8, 0.35] }
            }
            transition={{ duration: tok.duration, delay: tok.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            {tok.text}
          </motion.span>
        ))}

        {/* 5. Particules qui montent */}
        {!reduce &&
          particles.map((p, i) => (
            <motion.span
              key={i}
              className={`absolute bottom-0 rounded-full ${p.color}`}
              style={{ left: p.left, width: p.size, height: p.size }}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: '-105vh', opacity: [0, 0.9, 0.9, 0] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
      </div>

      {/* ===================== CONTENU ===================== */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Photo avec anneau lumineux rotatif */}
        <motion.div variants={item} className="relative mx-auto mb-8 h-36 w-36 md:h-40 md:w-40">
          <motion.div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-coral/30 dark:bg-coral/20 blur-2xl"
            animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full"
            style={{ background: 'conic-gradient(from 0deg, #FFA4A4, #BADFDB, #FFA4A4)' }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative h-full w-full rounded-full overflow-hidden border-4 border-cream dark:border-gray-900 shadow-2xl">
            <img src={imageSrc} alt={config.name} className="h-full w-full object-cover" />
          </div>
        </motion.div>

        {/* Badge de disponibilité */}
        <motion.div variants={item} className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-white/60 dark:bg-gray-800/60 backdrop-blur px-4 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-coral opacity-75 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
            </span>
            {t('hero.available')}
          </span>
        </motion.div>

        {/* Nom */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight"
        >
          {firstName} <span className="text-coral">{restName.join(' ')}</span>
        </motion.h1>

        {/* Titre en dégradé aux couleurs de la palette */}
        <motion.h2
          variants={item}
          className="text-2xl md:text-3xl font-semibold mb-6 bg-gradient-to-r from-coral to-coral-light dark:from-coral dark:via-coral-light dark:to-mint bg-clip-text text-transparent"
        >
          {t('hero.title')}
        </motion.h2>

        {/* Accroche */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* Boutons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-10"
        >
          <motion.button
            type="button"
            onClick={() => scrollToId('contact')}
            whileHover={reduce ? undefined : { scale: 1.05 }}
            whileTap={reduce ? undefined : { scale: 0.96 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-coral text-white shadow-lg shadow-coral/30 hover:bg-coral-light hover:shadow-xl transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
          >
            {t('hero.contactCta')}
            <ArrowRight className="w-5 h-5 rtl:rotate-180" aria-hidden="true" />
          </motion.button>

          <CvButton options={cvOptions} label={t('hero.cta')} />

          <button
            type="button"
            onClick={() => scrollToId('projects')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-semibold text-gray-700 dark:text-gray-200 hover:text-coral dark:hover:text-coral transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
          >
            <Rocket className="w-5 h-5" aria-hidden="true" />
            {t('projects.title')}
          </button>
        </motion.div>

        {/* Réseaux */}
        <motion.ul variants={item} className="flex items-center justify-center gap-4">
          {socials.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <motion.a
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                whileHover={reduce ? undefined : { y: -4, scale: 1.08 }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-coral/30 bg-white/60 dark:bg-gray-800/60 backdrop-blur text-gray-800 dark:text-white hover:bg-coral hover:text-white hover:border-coral transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </motion.a>
            </li>
          ))}
        </motion.ul>

        {/* Indicateur de défilement */}
        <motion.div variants={item} className="flex justify-center mt-14">
          <motion.button
            type="button"
            onClick={() => scrollToId('about')}
            aria-label={t('about.title')}
            animate={reduce ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="rounded-full p-1 text-coral focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
          >
            <ChevronDown className="w-8 h-8" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;