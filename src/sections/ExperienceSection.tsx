import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Briefcase } from 'lucide-react';
import { experienceData, experienceDataEn, experienceDataAr } from '../data/experience';
import { useLanguage } from '../contexts';

const ExperienceSection: React.FC = () => {
  const { t, language } = useLanguage();

  const data = language === 'en' ? experienceDataEn : language === 'ar' ? experienceDataAr : experienceData;

  const typeColors: Record<string, string> = {
    stage: 'bg-coral/20 text-coral border-coral/30',
    projet: 'bg-mint/30 text-emerald-700 dark:text-mint border-mint/40',
    freelance: 'bg-amber-100 text-amber-700 dark:text-amber-400 border-amber-200',
    emploi: 'bg-blue-100 text-blue-700 dark:text-blue-400 border-blue-200',
  };

  const typeLabels: Record<string, Record<string, string>> = {
    fr: { stage: 'Stage', projet: 'Projet', freelance: 'Freelance', emploi: 'Emploi' },
    en: { stage: 'Internship', projet: 'Project', freelance: 'Freelance', emploi: 'Job' },
    ar: { stage: 'تدريب', projet: 'مشروع', freelance: 'عمل حر', emploi: 'وظيفة' },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-20 px-4 bg-cream dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('experience.sectionTitle')} <span className="text-coral">{t('experience.sectionTitleHighlight')}</span>
          </h2>
          <div className="h-1 w-24 bg-coral mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('experience.subtitle')}
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-coral via-mint to-coral/30"></div>

          {data.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative mb-12 md:mb-16 flex flex-col md:flex-row ${
                index % 2 === 0 ? '' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="w-10 h-10 bg-white dark:bg-gray-900 border-4 border-coral rounded-full flex items-center justify-center text-lg shadow-lg"
                >
                  {exp.icon}
                </motion.div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'} pl-16 md:pl-0`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white/90 dark:bg-gray-700/90 p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all backdrop-blur-sm border border-gray-100 dark:border-gray-600 group"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${typeColors[exp.type]}`}>
                      {typeLabels[language]?.[exp.type] || exp.type}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-coral transition-colors">
                    {exp.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                    <span className="flex items-center gap-1 text-coral font-semibold">
                      <Briefcase className="w-3.5 h-3.5" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Tasks */}
                  <ul className="space-y-2 mb-5">
                    {exp.tasks.map((task, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-coral mt-0.5 flex-shrink-0">▸</span>
                        {task}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full border border-gray-200 dark:border-gray-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block w-1/2"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
