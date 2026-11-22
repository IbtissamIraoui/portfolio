import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { experienceData, experienceDataEn, experienceDataAr } from '../data/experience';
import { useLanguage } from '../contexts';

const ExperienceSection: React.FC = () => {
  const { t, language } = useLanguage();
  const reduce = !!useReducedMotion();

  const data =
    language === 'en' ? experienceDataEn : language === 'ar' ? experienceDataAr : experienceData;

  // Si l'utilisateur préfère moins d'animations, tout est affiché directement.
  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay },
          viewport: { once: true, amount: 0.15 },
        };

  const lineGrow = reduce
    ? {}
    : {
        initial: { scaleY: 0 },
        whileInView: { scaleY: 1 },
        transition: { duration: 1.4, ease: 'easeOut' as const },
        viewport: { once: true },
      };

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-24 px-4 bg-cream dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Titre */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> experience
          </p>
          <h2
            id="experience-title"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white"
          >
            {t('experience.sectionTitle')}{' '}
            <span className="text-coral">{t('experience.sectionTitleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">{t('experience.subtitle')}</p>
        </motion.div>

        {/* Timeline verticale à gauche */}
        <ol className="relative ltr:pl-11 rtl:pr-11">
          {/* Ligne verticale qui se dessine au scroll */}
          <motion.div
            aria-hidden="true"
            {...lineGrow}
            className="absolute top-3 bottom-0 w-0.5 origin-top bg-gradient-to-b from-coral via-mint to-transparent ltr:left-[11px] rtl:right-[11px]"
          />

          {data.map((exp, index) => {
            const isLatest = index === 0;
            return (
              <motion.li
                key={`${exp.company}-${exp.period}`}
                {...fadeUp(reduce ? 0 : Math.min(index * 0.08, 0.3))}
                className="relative mb-8 last:mb-0"
              >
                {/* Point de la timeline */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 md:top-8 flex h-6 w-6 ltr:-left-11 rtl:-right-11"
                >
                  {isLatest && (
                    <span className="absolute inset-0 rounded-full bg-coral/60 animate-ping motion-reduce:animate-none" />
                  )}
                  <span className="relative h-6 w-6 rounded-full bg-coral border-4 border-cream dark:border-gray-800 shadow-md shadow-coral/40" />
                </span>

                {/* Carte */}
                <motion.article
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="group rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 md:p-8 shadow-sm hover:shadow-2xl hover:shadow-coral/10 hover:border-coral/70 transition-all"
                >
                  {/* En-tête : titre + entreprise à gauche, date à droite */}
                  <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-coral transition-colors">
                        {exp.title}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-semibold text-coral">{exp.company}</span>
                        <span className="h-4 w-px bg-gray-300 dark:bg-gray-500" aria-hidden="true" />
                        <span className="text-gray-500 dark:text-gray-400">{exp.location}</span>
                      </p>
                    </div>

                    <span className="shrink-0 self-start font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </header>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Missions */}
                  {exp.tasks.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {exp.tasks.map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2 text-sm md:text-base text-gray-700 dark:text-gray-300"
                        >
                          <span className="mt-0.5 shrink-0 text-coral rtl:rotate-180" aria-hidden="true">
                            ▸
                          </span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technologies (masquées s'il n'y en a pas) */}
                  {exp.technologies.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {exp.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-1 font-mono text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-mint-strong dark:text-mint"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;