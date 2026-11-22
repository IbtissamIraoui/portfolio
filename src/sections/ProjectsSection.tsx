import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Github, ExternalLink, Code2, X, Briefcase, GraduationCap } from 'lucide-react';
import { config } from '../config';
import { projectsData, projectFilterCategories, type Project } from '../data/projects';
import { useLanguage, type Language } from '../contexts';

/* ────────────────────────────────────────────
   Helpers
   ──────────────────────────────────────────── */

const getProjectDescription = (project: Project, language: Language): string => {
  switch (language) {
    case 'en':
      return project.descriptionEn;
    case 'ar':
      return project.descriptionAr;
    default:
      return project.description;
  }
};

const getDetailedDescription = (project: Project, language: Language): string[] => {
  switch (language) {
    case 'en':
      return project.detailedDescriptionEn;
    case 'ar':
      return project.detailedDescriptionAr;
    default:
      return project.detailedDescription;
  }
};

const getBadge = (project: Project, language: Language): string => {
  switch (language) {
    case 'en':
      return project.badgeEn;
    case 'ar':
      return project.badgeAr;
    default:
      return project.badge;
  }
};

/* ────────────────────────────────────────────
   Placeholder Image (SVG inline – matches palette)
   ──────────────────────────────────────────── */

const ProjectPlaceholder: React.FC<{ title: string }> = ({ title }) => (
  <div
    className="flex flex-col items-center justify-center h-full w-full
      bg-gradient-to-br from-coral/10 via-cream to-mint/20
      dark:from-coral/5 dark:via-gray-800 dark:to-mint/10"
    aria-hidden="true"
  >
    <Code2 className="w-10 h-10 text-coral/40 dark:text-coral/30 mb-2" />
    <span className="text-xs font-medium text-gray-400 dark:text-gray-500 max-w-[80%] text-center truncate">
      {title}
    </span>
  </div>
);

/* ────────────────────────────────────────────
   Modal
   ──────────────────────────────────────────── */

interface ProjectModalProps {
  project: Project;
  language: Language;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, language, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Trap focus inside the modal
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const focusableSelectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusableElements = modal.querySelectorAll<HTMLElement>(focusableSelectors);
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    closeButtonRef.current?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable?.focus();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable?.focus();
          }
        }
      }
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleTab);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleTab);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const detailedDesc = getDetailedDescription(project, language);
  const badge = getBadge(project, language);
  const isPro = project.category.includes('Full-Stack');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={handleBackdropClick}
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto
          bg-white dark:bg-gray-800 rounded-2xl shadow-2xl
          border border-gray-200 dark:border-gray-700"
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full
            bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300
            hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          aria-label={language === 'en' ? 'Close modal' : language === 'ar' ? 'إغلاق' : 'Fermer la modale'}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image area */}
        <div className="relative w-full aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden rounded-t-2xl">
          {project.screenshot ? (
            <img
              src={project.screenshot}
              alt={`Capture d'écran – ${project.title}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectPlaceholder title={project.title} />
          )}
        </div>

        <div className="p-6 md:p-8">
          {/* Badge */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                ${isPro
                  ? 'bg-coral/15 text-coral border border-coral/30'
                  : 'bg-mint/20 text-emerald-700 dark:text-mint border border-mint/40'}`}
            >
              {isPro ? <Briefcase className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
              {badge}
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {project.year}
            </span>
          </div>

          {/* Title */}
          <h3
            id={`modal-title-${project.id}`}
            className="text-2xl font-bold text-gray-900 dark:text-white mb-4"
          >
            {project.title}
          </h3>

          {/* Detailed description */}
          <ul className="space-y-2 mb-6">
            {detailedDesc.map((line, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                <span className="text-coral mt-0.5 flex-shrink-0">▸</span>
                {line}
              </li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-coral/10 dark:bg-coral/20
                  text-coral dark:text-coral-light
                  text-xs font-semibold uppercase tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3
                  rounded-xl bg-gray-900 dark:bg-gray-700 text-white text-sm font-semibold
                  hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3
                  rounded-xl bg-coral text-white text-sm font-semibold
                  hover:bg-coral-light transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Démo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ────────────────────────────────────────────
   Project Card
   ──────────────────────────────────────────── */

const ProjectCard: React.FC<{
  project: Project;
  language: Language;
  onOpenModal: (project: Project) => void;
}> = ({ project, language, onOpenModal }) => {
  const isPro = project.category.includes('Full-Stack');
  const reduce = !!useReducedMotion();

  /* Inclinaison 3D qui suit le pointeur sur la carte */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 150, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 150, damping: 18, mass: 0.4 });
  const rotateY = useTransform(sx, (v) => v * 10);
  const rotateX = useTransform(sy, (v) => v * -10);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={reduce ? undefined : { y: -6 }}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="group flex flex-col bg-white dark:bg-gray-900
        rounded-2xl border border-gray-200 dark:border-gray-700
        hover:border-coral/70 dark:hover:border-coral/60
        shadow-sm hover:shadow-2xl hover:shadow-coral/10 dark:hover:shadow-black/40
        overflow-hidden transition-[box-shadow,border-color] duration-300 cursor-pointer
        focus-within:ring-2 focus-within:ring-coral"
      onClick={() => onOpenModal(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${language === 'en' ? 'View details for' : language === 'ar' ? 'عرض تفاصيل' : 'Voir les détails de'} ${project.title}`}
    >
      {/* Screenshot area */}
      <div className="relative w-full aspect-video overflow-hidden">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`Capture d'écran – ${project.title}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}

        {/* Badge — top right */}
        <div className="absolute top-3 right-3" dir="ltr">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm
              ${isPro
                ? 'bg-coral/90 text-white'
                : 'bg-mint/90 text-gray-800'}`}
          >
            {isPro ? <Briefcase className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
            {isPro
              ? (language === 'en' ? 'Professional' : language === 'ar' ? 'مهني' : 'Professionnel')
              : (language === 'en' ? 'Academic' : language === 'ar' ? 'أكاديمي' : 'Académique')}
          </span>
        </div>

        {/* Year — top left */}
        <div className="absolute top-3 left-3" dir="ltr">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-black/50 text-white text-xs font-semibold backdrop-blur-sm">
            {project.year}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-coral transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1">
          {getProjectDescription(project, language)}
        </p>

        {/* Technology pills */}
        <div className="flex flex-wrap gap-2 mb-5" dir="ltr">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-700
                bg-gray-50 dark:bg-gray-800
                text-mint-strong dark:text-mint
                font-mono text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons — stop propagation so the card click doesn't fire */}
        <div className="flex gap-3 mt-auto" onClick={(e) => e.stopPropagation()}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5
                rounded-xl bg-gray-900 dark:bg-gray-700 text-white text-sm font-semibold
                hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
              aria-label={`GitHub — ${project.title}`}
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5
                rounded-xl bg-coral text-white text-sm font-semibold
                hover:bg-coral-light transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
              aria-label={`Démo — ${project.title}`}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Démo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

/* ────────────────────────────────────────────
   Projects Section
   ──────────────────────────────────────────── */

const ProjectsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Tous') return projectsData;
    return projectsData.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  const handleOpenModal = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const getFilterLabel = (filter: string): string => {
    if (filter === 'Tous') {
      return t('projects.all');
    }
    return filter;
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 bg-white dark:bg-gray-800 transition-colors duration-300"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> projects
          </p>
          <h2
            id="projects-heading"
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white"
          >
            {t('projects.sectionTitle')}{' '}
            <span className="text-coral">{t('projects.sectionTitleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-14"
          role="tablist"
          aria-label={language === 'en' ? 'Project filters' : language === 'ar' ? 'تصفية المشاريع' : 'Filtres de projets'}
        >
          {projectFilterCategories.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                role="tab"
                aria-selected={isActive}
                aria-controls="projects-grid"
                aria-label={`${language === 'en' ? 'Filter' : language === 'ar' ? 'تصفية' : 'Filtrer'}: ${getFilterLabel(filter)}`}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2
                  ${
                    isActive
                      ? 'bg-coral text-gray-900 shadow-lg shadow-coral/25'
                      : 'bg-transparent text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-coral hover:text-coral-strong dark:hover:text-coral'
                  }`}
              >
                {getFilterLabel(filter)}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Projects grid */}
        <div id="projects-grid" role="tabpanel">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  language={language}
                  onOpenModal={handleOpenModal}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                {t('projects.noResults')}
              </p>
            </div>
          )}
        </div>

        {/* GitHub CTA banner */}
        <motion.a
          href={config.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-14 flex items-center justify-center gap-3 px-8 py-5
            rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-700 dark:to-gray-600
            text-white text-lg font-semibold
            shadow-lg hover:shadow-2xl transition-shadow duration-300
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
          aria-label={t('projects.viewAll')}
        >
          <Github className="w-6 h-6" aria-hidden="true" />
          <span>
            {language === 'en'
              ? 'Want to see more projects? Visit my GitHub!'
              : language === 'ar'
              ? 'هل تريد مشاهدة المزيد من المشاريع؟ زُر حسابي على GitHub!'
              : 'Si vous voulez voir d\'autres projets, visitez mon GitHub !'}
          </span>
          <ExternalLink className="w-5 h-5 opacity-70" aria-hidden="true" />
        </motion.a>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            language={language}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
