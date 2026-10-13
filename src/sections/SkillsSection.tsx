import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { useLanguage, type Language } from '../contexts';

/**
 * Reusable SkillChip component — a rounded pill with a Devicon icon and skill name.
 */
const SkillChip: React.FC<{ name: string; icon: string }> = ({ name, icon }) => (
  <motion.span
    whileHover={{ y: -3, boxShadow: '0 8px 25px rgba(99,102,241,0.25)' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className="skill-chip inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full
      bg-white/90 dark:bg-gray-700/90
      border border-gray-200 dark:border-gray-600
      hover:border-indigo-400 dark:hover:border-indigo-400
      shadow-sm hover:shadow-md
      text-sm font-medium text-gray-800 dark:text-gray-200
      backdrop-blur-sm cursor-default
      transition-colors duration-200
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
    tabIndex={0}
    role="listitem"
    aria-label={name}
  >
    <i className={`${icon} text-lg`} aria-hidden="true" />
    {name}
  </motion.span>
);

/**
 * Get the localized category label based on the current language.
 */
const getCategoryLabel = (
  cat: typeof skillCategories[number],
  language: Language
): string => {
  switch (language) {
    case 'en':
      return cat.labelEn;
    case 'ar':
      return cat.labelAr;
    default:
      return cat.label;
  }
};

const SkillsSection: React.FC = () => {
  const { t, language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section
      id="skills"
      className="py-20 px-4 bg-gradient-to-b from-cream dark:from-gray-900 to-white dark:to-gray-800 transition-colors duration-300"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="skills-heading"
            className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white"
          >
            {t('skills.title')}{' '}
            <span className="text-coral">{t('skills.titleHighlight')}</span>
          </h2>
          <div className="h-1 w-24 bg-coral mx-auto" />
        </motion.div>

        {/* All categories displayed at once */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-12"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={categoryVariants}
              className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-100 dark:border-gray-700/50"
            >
              {/* Category subtitle with gradient */}
              <h3
                className={`text-xl md:text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
              >
                {getCategoryLabel(category, language)}
              </h3>

              {/* Skills pills — flex-wrap */}
              <div className="flex flex-wrap gap-3" role="list" aria-label={getCategoryLabel(category, language)}>
                {category.skills.map((skill) => (
                  <SkillChip key={skill.name} name={skill.name} icon={skill.icon} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
