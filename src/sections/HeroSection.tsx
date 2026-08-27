import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, FileText, Rocket, MessageSquare } from 'lucide-react';
import { config } from '../config';
import { useLanguage } from '../contexts';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  // image.png is located in the same folder as this file — use Vite's new URL helper
  const imageSrc = new URL('./image.png', import.meta.url).href;

  const containerRef = useRef<HTMLElement | null>(null);
  const blobARef = useRef<HTMLDivElement | null>(null);
  const blobBRef = useRef<HTMLDivElement | null>(null);
  const blobCRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const elem = containerRef.current;
    if (!elem) return;

    const handleMove = (e: MouseEvent) => {
      const rect = elem.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // normalized -1 .. 1
      pointer.current.x = (e.clientX - cx) / rect.width;
      pointer.current.y = (e.clientY - cy) / rect.height;

      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(() => {
          const px = pointer.current.x;
          const py = pointer.current.y;
          // subtle parallax multipliers
          if (blobARef.current) blobARef.current.style.transform = `translate3d(${px * 40}px, ${py * 30}px, 0) scale(1.05)`;
          if (blobBRef.current) blobBRef.current.style.transform = `translate3d(${px * -30}px, ${py * -20}px, 0) scale(1.02)`;
          if (blobCRef.current) blobCRef.current.style.transform = `translate3d(${px * 55}px, ${py * -40}px, 0) scale(0.98)`;
          rafRef.current = null;
        });
      }
    };

    elem.addEventListener('mousemove', handleMove);
    elem.addEventListener('touchmove', (ev: TouchEvent) => {
      if (!ev.touches || ev.touches.length === 0) return;
      const t = ev.touches[0];
      handleMove(t as unknown as MouseEvent);
    });

    return () => {
      elem.removeEventListener('mousemove', handleMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen bg-gradient-to-b from-cream dark:from-gray-900 via-cream dark:via-gray-900 to-coral-light/20 dark:to-gray-800/50 flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-mint/20 dark:bg-mint/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-coral/10 dark:bg-coral/5 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Cursor-driven parallax blobs (controlled via JS) */}
        <div ref={blobARef} className="absolute top-10 left-1/4 w-56 h-56 bg-mint/25 dark:bg-mint/15 rounded-full blur-2xl transform will-change-transform" />
        <div ref={blobBRef} className="absolute bottom-10 right-1/4 w-72 h-72 bg-coral/15 dark:bg-coral/8 rounded-full blur-2xl transform will-change-transform" />
        <div ref={blobCRef} className="absolute top-1/3 right-1/3 w-40 h-40 bg-amber-200/10 dark:bg-amber-200/6 rounded-full blur-2xl transform will-change-transform" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-coral shadow-2xl hover:shadow-coral/50 transition-shadow dark:shadow-coral/30">
            <img
              src={imageSrc}
              alt={config.name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Titre et Accroche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-4 text-gray-900 dark:text-white">
            {config.name.split(' ')[0]} <span className="text-coral">{config.name.split(' ')[1]}</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-700 dark:text-gray-300">
            {t('hero.title')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>
        </motion.div>

        {/* Boutons CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href={config.cvLink}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-coral text-white rounded-lg font-semibold hover:bg-coral-light transition-all shadow-lg hover:shadow-xl dark:shadow-coral/20 flex items-center justify-center"
            aria-label={t('hero.cta')}
          >
            <FileText className="w-5 h-5 mr-2" /> {t('hero.cta')}
          </motion.a>

          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-coral text-coral dark:text-coral-light rounded-lg font-semibold hover:bg-coral hover:text-white dark:hover:bg-coral/20 transition-all flex items-center justify-center"
            aria-label={t('projects.title')}
          >
            <Rocket className="w-5 h-5 mr-2" /> {t('projects.title')}
          </motion.button>

          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-mint text-gray-900 dark:bg-mint/80 dark:text-white rounded-lg font-semibold hover:bg-mint/80 dark:hover:bg-mint/60 transition-all shadow-lg hover:shadow-xl dark:shadow-mint/20 flex items-center justify-center"
            aria-label={t('contact.title')}
          >
            <MessageSquare className="w-5 h-5 mr-2" /> {t('contact.title')}
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mt-16"
        >
          <ChevronDown className="w-8 h-8 text-coral" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
