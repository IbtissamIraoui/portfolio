import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Server, Layout, Database, Wrench, type LucideIcon } from 'lucide-react';
import { skillCategories, type Skill, type SkillCategory } from '../data/skills';
import { useLanguage } from '../contexts';

const categoryIcons: Record<SkillCategory['id'], LucideIcon> = {
  programming: Code2,
  backend: Server,
  frontend: Layout,
  databases: Database,
  devops: Wrench,
};

const accentStyles = {
  coral: {
    card: 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-coral/70 dark:hover:border-coral/60',
    bar: 'from-coral to-coral-light',
    icon: 'bg-coral/25 text-coral-strong dark:bg-coral/20 dark:text-coral',
    title: 'text-coral-strong dark:text-coral',
    badge: 'bg-coral/25 text-coral-strong dark:bg-coral/20 dark:text-coral',
    chip: 'border-gray-200 bg-gray-50 hover:border-coral-strong hover:bg-coral/15 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-coral dark:hover:bg-coral/15',
    iconFallback: 'text-coral-strong dark:text-coral',
    shadow: 'rgba(226,109,109,0.18)',
  },
  mint: {
    card: 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-mint-strong/60 dark:hover:border-mint/60',
    bar: 'from-mint to-mint-strong',
    icon: 'bg-mint/50 text-mint-strong dark:bg-mint/20 dark:text-mint',
    title: 'text-mint-strong dark:text-mint',
    badge: 'bg-mint/50 text-mint-strong dark:bg-mint/20 dark:text-mint',
    chip: 'border-gray-200 bg-gray-50 hover:border-mint-strong hover:bg-mint/30 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-mint dark:hover:bg-mint/15',
    iconFallback: 'text-mint-strong dark:text-mint',
    shadow: 'rgba(79,156,148,0.18)',
  },
} as const;

const SkillChip: React.FC<{
  skill: Skill;
  accent: SkillCategory['accent'];
  reducedMotion: boolean;
}> = ({ skill, accent, reducedMotion }) => {
  const style = accentStyles[accent];

  return (
    <motion.div
      whileHover={reducedMotion ? undefined : { y: -3, boxShadow: `0 8px 18px ${style.shadow}` }}
      transition={{ type: 'spring', stiffness: 340, damping: 22 }}
      className={`skill-chip inline-flex cursor-default items-center gap-2.5 rounded-lg border px-3 py-2 font-mono text-[13px] font-medium text-gray-800 shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-cream dark:text-gray-100 dark:focus-visible:ring-offset-gray-900 ${style.chip}`}
      tabIndex={0}
      aria-label={skill.name}
    >
      <i className={`${skill.icon}-colored text-lg`} aria-hidden="true" />
      <span>{skill.name}</span>
    </motion.div>
  );
};

const SkillCategoryCard: React.FC<{
  category: SkillCategory;
  title: string;
  reducedMotion: boolean;
}> = ({ category, title, reducedMotion }) => {
  const Icon = categoryIcons[category.id];
  const style = accentStyles[category.accent];
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
  };
  const chipVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.25, delay: index * 0.04, ease: 'easeOut' as const },
    }),
  };

  return (
    <motion.article
      variants={reducedMotion ? undefined : cardVariants}
      className={`group relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-[box-shadow,border-color] duration-300 hover:shadow-xl md:p-6 ${style.card} ${category.id === 'programming' ? 'md:col-span-2' : ''}`}
    >
      <div className={`skill-accent-bar relative mb-5 h-0.5 w-16 overflow-hidden rounded-full bg-gradient-to-r ${style.bar}`}>
        <span className="skill-accent-shine absolute inset-y-0 -left-1/3 w-1/3 bg-white/35" />
      </div>

      <div className="mb-5 flex items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}>
          <Icon size={21} aria-hidden="true" />
        </span>
        <h3 className={`min-w-0 flex-1 text-lg font-bold md:text-xl ${style.title}`}>{title}</h3>
        <span dir="ltr" className={`rounded-md px-2 py-1 font-mono text-xs font-semibold tabular-nums ${style.badge}`} aria-label={`${category.skills.length}`}>
          {category.skills.length}
        </span>
      </div>

      <ul className="flex list-none flex-wrap gap-2.5 p-0" aria-label={title}>
        {category.skills.map((skill, index) => (
          <motion.li
            key={skill.name}
            custom={index}
            variants={reducedMotion ? undefined : chipVariants}
            className="list-none"
          >
            <SkillChip skill={skill} accent={category.accent} reducedMotion={reducedMotion} />
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
};

const SkillsSection: React.FC = () => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="bg-gradient-to-b from-cream to-white px-4 py-24 transition-colors duration-300 dark:from-gray-900 dark:to-gray-800"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-14">
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> skills
          </p>
          <h2 id="skills-heading" className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-6xl">
            {t('skills.title')}{' '}
            <span className="text-coral">{t('skills.titleHighlight')}</span>
          </h2>
        </div>

        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          initial={reducedMotion ? false : 'hidden'}
          whileInView={reducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
          aria-label={t('skills.titleHighlight')}
        >
          {skillCategories.map((category) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              title={t(`skills.${category.translationKey}`)}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
