import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGitHubProjects, getProjectCategory } from '../data/github';
import { ExternalLink, Github, Star } from 'lucide-react';
import { useLanguage } from '../contexts';

const ProjectsSection: React.FC = () => {
  const { projects, loading, error } = useGitHubProjects();
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const { t } = useLanguage();

  const filters = ['Web', 'Backend', 'IA', 'Réseaux'];

  const filteredProjects = selectedFilter
    ? projects.filter((project) => {
        const categories = getProjectCategory(project.topics, project.language);
        return categories.includes(selectedFilter);
      })
    : projects.slice(0, 9);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-gray-800 transition-colors duration-300">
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
            {t('projects.sectionTitle')} <span className="text-coral">{t('projects.sectionTitleHighlight')}</span>
          </h2>
          <div className="h-1 w-24 bg-coral mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('projects.subtitle')}
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <motion.button
            onClick={() => setSelectedFilter(null)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedFilter === null
                ? 'bg-coral text-white shadow-lg dark:shadow-coral/20'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {t('projects.all')}
          </motion.button>

          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedFilter === filter
                  ? 'bg-coral text-white shadow-lg dark:shadow-coral/20'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin">
              <div className="w-12 h-12 border-4 border-coral border-t-coral-light rounded-full mx-auto"></div>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">{t('projects.loading')}</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-600">
            <p>{error}</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => {
              const categories = getProjectCategory(project.topics, project.language);
              return (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="group bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg hover:shadow-2xl transition-all overflow-hidden backdrop-blur-sm dark:shadow-gray-900/50"
                >
                  <div className="p-6 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white flex-1 line-clamp-2">
                        {project.name}
                      </h3>
                      {project.stargazers_count > 0 && (
                        <div className="flex items-center gap-1 ml-2 bg-yellow-100 px-2 py-1 rounded">
                          <Star className="w-4 h-4 text-yellow-600" />
                          <span className="text-sm font-bold text-yellow-600">
                            {project.stargazers_count}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {project.description && (
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                        {project.description}
                      </p>
                    )}

                    {/* Categories */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {categories.map((category, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-coral/20 text-coral text-xs font-semibold rounded-full"
                        >
                          {category}
                        </span>
                      ))}
                    </div>

                    {/* Technologies */}
                    {project.language && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                        <span className="inline-block bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded">
                          {project.language}
                        </span>
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-3 mt-auto">
                      <a
                        href={project.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-coral text-white rounded-lg hover:bg-coral-light transition-all font-semibold"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </a>
                      <a
                        href={project.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {!loading && !error && filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {t('projects.noResults')}
            </p>
          </div>
        )}

        {/* See More on GitHub */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <a
              href="https://github.com/IbtissamIraoui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gray-900 dark:bg-coral text-white rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-coral-light transition-all shadow-lg hover:shadow-xl dark:shadow-coral/20"
            >
              {t('projects.viewAll')}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
