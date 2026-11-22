import React from 'react';
import { motion } from 'framer-motion';
import { educationData, languagesData } from '../data/education';
import { useLanguage } from '../contexts';

const EducationSection: React.FC = () => {
  const { t } = useLanguage();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-24 px-4 bg-gradient-to-b from-white dark:from-gray-900 to-cream dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> education
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white">
            {t('education.sectionTitle')} <span className="text-coral">{t('education.sectionTitleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-coral to-mint"></div>

            {/* Education Items */}
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`mb-12 md:mb-20 flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-coral/10 transition-all border border-gray-200 dark:border-gray-700 hover:border-coral/70"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">🎓</span>
                      <span dir="ltr" className="font-mono text-sm font-bold text-coral-strong dark:text-coral">
                        {edu.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-lg text-coral font-semibold mb-2">
                      {edu.school}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 font-semibold mb-2">{edu.field}</p>
                    <p className="text-gray-600 dark:text-gray-400">{edu.description}</p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex justify-center w-full md:w-0">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-4 h-4 bg-coral rounded-full border-4 border-white absolute top-8"
                  />
                </div>

                {/* Spacer */}
                <div className="w-full md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12 text-center text-gray-900 dark:text-white">
            <span className="text-coral">{t('education.languagesTitle')}</span>
          </h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {languagesData.map((lang, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">{lang.name}</h4>
                  {lang.native && (
                    <span className="text-xs bg-coral text-white px-3 py-1 rounded-full font-semibold">
                      {t('education.native')}
                    </span>
                  )}
                </div>

                {/* Language Level Bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-coral to-coral-light rounded-full"
                  />
                </div>

                <div className="mt-3 text-sm text-gray-600 dark:text-gray-400 flex justify-between">
                  <span>{t('education.level')}</span>
                  <span className="font-semibold text-coral">{lang.level}%</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
