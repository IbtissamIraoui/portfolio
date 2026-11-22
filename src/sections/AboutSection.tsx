import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../contexts';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const reduceMotion = !!useReducedMotion();

  // Si l'utilisateur préfère moins d'animations, tout est affiché directement.
  const fadeUp = (delay = 0) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay },
          viewport: { once: true },
        };

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-24 px-4 bg-cream dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-3xl mx-auto">
        {/* Titre */}
        <motion.div {...fadeUp()} className="text-center mb-12">
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> about
          </p>
          <h2
            id="about-title"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white"
          >
            {t('about.title')} <span className="text-coral">{t('about.titleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Les 2 paragraphes */}
        {/* Les textes viennent de nos fichiers de traduction (contenu statique de confiance). */}
        <div className="text-center space-y-6">
          <motion.p
            {...fadeUp(0.1)}
            className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('about.intro1') }}
          />
          <motion.p
            {...fadeUp(0.25)}
            className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('about.intro2') }}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;