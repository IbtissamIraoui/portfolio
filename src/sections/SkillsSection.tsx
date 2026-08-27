import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData, categories } from '../data/skills';
import { useLanguage } from '../contexts';

const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('webDevelopment');
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  const skillsToDisplay = skillsData[selectedCategory as keyof typeof skillsData] || [];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-cream dark:from-gray-900 to-white dark:to-gray-800 transition-colors duration-300">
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
            {t('skills.title')} <span className="text-coral">{t('skills.titleHighlight')}</span>
          </h2>
          <div className="h-1 w-24 bg-coral mx-auto"></div>
        </motion.div>

        {/* Categories Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === category.key
                  ? 'bg-coral text-white shadow-lg dark:shadow-coral/20'
                  : 'bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600 border border-coral/20'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {skillsToDisplay.map((skill, index) => (
              <motion.div key={index} variants={itemVariants}>
                <div className="bg-white/80 dark:bg-gray-700/80 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all backdrop-blur-sm border border-mint/20 dark:border-mint/10">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{skill.name}</h3>
                    <span className="text-sm font-semibold text-coral dark:text-coral-light">{skill.level}%</span>
                  </div>
                  
                  {/* Skill Bar */}
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-coral to-coral-light dark:from-coral dark:to-coral-light rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-mint/20 dark:from-mint/10 to-coral/10 dark:to-coral/5 p-8 rounded-lg text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t('skills.toolsTitle')}</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Git/GitHub', 'Agile', 'RESTful APIs', 'Microservices', 'Clean Code', 'Testing'].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 bg-white dark:bg-gray-700 rounded-full border border-coral/30 dark:border-coral/20 text-gray-700 dark:text-gray-300 font-semibold"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
