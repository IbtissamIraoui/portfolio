import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const highlightKeys = ['fullstack', 'network', 'cloud', 'ai', 'security', 'teamwork'] as const;
  const highlightIcons: Record<string, string> = {
    fullstack: '💻',
    network: '🌐',
    cloud: '☁️',
    ai: '🤖',
    security: '🔒',
    teamwork: '👥',
  };

  return (
    <section id="about" className="py-20 px-4 bg-cream dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('about.title')} <span className="text-coral">{t('about.titleHighlight')}</span>
          </h2>
          <div className="h-1 w-24 bg-coral mx-auto"></div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 bg-white/60 dark:bg-gray-700/60 p-8 rounded-lg backdrop-blur-sm shadow-lg dark:shadow-gray-900/50"
        >
          <p
            className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6"
            dangerouslySetInnerHTML={{ __html: t('about.intro1') }}
          />
          <p
            className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('about.intro2') }}
          />
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {highlightKeys.map((key, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white/80 dark:bg-gray-700/80 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all backdrop-blur-sm border border-coral/10 dark:border-coral/20"
            >
              <div className="text-5xl mb-4">{highlightIcons[key]}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                {t(`about.highlights.${key}.title`)}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(`about.highlights.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            {t('about.description')}
          </p>
          <a
            href="#skills"
            className="inline-block px-8 py-4 bg-coral text-white rounded-lg font-semibold hover:bg-coral-light transition-all hover:shadow-lg dark:shadow-coral/20"
          >
            {t('skills.titleHighlight')} →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
