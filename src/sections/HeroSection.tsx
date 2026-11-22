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

// Les liens viennent de config.ts (source unique). Un lien vide masque l'icône.
const LINKEDIN_URL = config.socials.linkedin;
const GITHUB_URL = config.socials.github;
const EMAIL = config.email;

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
/*  Mots-clés qui défilent (neutres : identiques dans les 3 langues)           */
/* -------------------------------------------------------------------------- */

const rotatingWords = ['React', 'Spring Boot', 'Angular', 'RAG & LLM', 'Réseaux'];

const useTypewriter = (words: string[], enabled: boolean) => {
  const [text, setText] = useState(enabled ? '' : words[0]);

  useEffect(() => {
    if (!enabled) return;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));

      let delay = deleting ? 45 : 85;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [words, enabled]);

  return text;
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const reduce = !!useReducedMotion();
  const typed = useTypewriter(rotatingWords, !reduce);

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  // image.png est dans le même dossier que ce fichier (helper Vite)
  const imageSrc = new URL('./image.png', import.meta.url).href;

  const [firstName, ...restName] = config.name.split(' ');

  /* ---- Position du pointeur normalisée de -0.5 à 0.5 (inclinaison 3D de la photo) ---- */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.4 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateY = useTransform(sx, (v) => v * 14);
  const rotateX = useTransform(sy, (v) => v * -14);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  /* ---- Animations d'entrée ---- */
  const container = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
      };
  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
      };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 bg-cream dark:bg-gray-900 transition-colors duration-300"
    >
      {/* ===================== ARRIÈRE-PLAN SOBRE ===================== */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {/* Grille de points, estompée vers les bords */}
        <div
          className="absolute inset-0 opacity-70 dark:opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,164,164,0.55) 1.2px, transparent 1.2px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at 70% 45%, black 10%, transparent 65%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 45%, black 10%, transparent 65%)',
          }}
        />
        {/* Une seule lueur douce derrière la photo */}
        <motion.div
          className="absolute top-1/4 right-[8%] h-[28rem] w-[28rem] rounded-full bg-mint/40 dark:bg-mint/10 blur-3xl"
          animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ===================== CONTENU ===================== */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]"
      >
        {/* ---------- Texte ---------- */}
        <div className="text-center lg:text-start order-2 lg:order-1">
          <motion.div variants={item} className="mb-6 flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-white/60 dark:bg-gray-800/60 backdrop-blur px-4 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-coral opacity-75 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
              </span>
              {t('hero.available')}
            </span>
          </motion.div>

          {/* Ligne façon terminal */}
          <motion.p
            variants={item}
            dir="ltr"
            className="mb-3 font-mono text-sm md:text-base text-mint-strong dark:text-mint"
          >
            <span className="text-coral-strong dark:text-coral">&gt;</span> stack:{' '}
            <span className="font-semibold">{typed}</span>
            {!reduce && <span className="ml-0.5 inline-block w-2 animate-pulse">_</span>}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-5 text-gray-900 dark:text-white tracking-tight leading-[1.05]"
          >
            {firstName}
            <br />
            <span className="text-coral">{restName.join(' ')}</span>
          </motion.h1>

          <motion.h2
            variants={item}
            className="text-xl md:text-2xl font-semibold mb-5 text-gray-800 dark:text-gray-100"
          >
            {t('hero.title')}
          </motion.h2>

          <motion.p
            variants={item}
            className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 mb-9"
          >
            <motion.button
              type="button"
              onClick={() => scrollToId('contact')}
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-coral text-gray-900 shadow-lg shadow-coral/30 hover:bg-coral-light hover:shadow-xl transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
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

          <motion.ul variants={item} className="flex items-center justify-center lg:justify-start gap-3">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <motion.a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  whileHover={reduce ? undefined : { y: -4, scale: 1.08 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-coral/30 bg-white/60 dark:bg-gray-800/60 backdrop-blur text-gray-800 dark:text-white hover:bg-coral hover:text-white hover:border-coral transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- Photo (inclinaison 3D au survol) ---------- */}
        <motion.div
          variants={item}
          className="order-1 lg:order-2 flex justify-center"
          style={{ perspective: 900 }}
        >
          <motion.div
            style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-96 lg:w-96"
          >
            {/* Cadre décalé */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-coral/60"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white dark:bg-gray-800 shadow-2xl ring-1 ring-black/5 dark:ring-white/10">
              <img src={imageSrc} alt={config.name} className="h-full w-full object-cover" />
            </div>

            {/* Puces tech flottantes */}
            <motion.span
              aria-hidden="true"
              dir="ltr"
              style={{ transform: 'translateZ(50px)' }}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 rounded-xl bg-white dark:bg-gray-800 px-3 py-1.5 font-mono text-sm font-bold text-coral-strong dark:text-coral shadow-lg ring-1 ring-black/5 dark:ring-white/10"
            >
              &lt;/&gt;
            </motion.span>
            <motion.span
              aria-hidden="true"
              dir="ltr"
              style={{ transform: 'translateZ(50px)' }}
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-4 rounded-xl bg-white dark:bg-gray-800 px-3 py-1.5 font-mono text-sm font-bold text-mint-strong dark:text-mint shadow-lg ring-1 ring-black/5 dark:ring-white/10"
            >
              AI
            </motion.span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Indicateur de défilement */}
      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        aria-label={t('about.title')}
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-1 text-coral hidden sm:block focus:outline-none focus-visible:ring-4 focus-visible:ring-coral/40"
      >
        <ChevronDown className="w-7 h-7" aria-hidden="true" />
      </motion.button>
    </section>
  );
};

export default HeroSection;
