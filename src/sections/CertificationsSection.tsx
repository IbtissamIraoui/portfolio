import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Clock, Cloud, GraduationCap } from 'lucide-react';
import {
  certificationsData,
  certificationGroups,
  type Certification,
} from '../data/certifications';
import { useLanguage, type Language } from '../contexts';

/* ────────────────────────────────────────────
   Logos des organismes
   ──────────────────────────────────────────── */

// [À COMPLÉTER] : ajoute les fichiers de logo officiels (téléchargés depuis la page "brand"
// de chaque organisme) dans le dossier /public/logos/, puis décommente les lignes.
// La clé correspond à `cert.group`. Sans fichier, une icône neutre s'affiche à la place.
const issuerLogos: Record<string, string> = {
  // aws: '/logos/aws.svg',
  // openclassrooms: '/logos/openclassrooms.svg',
};

// Icônes de la police Devicon (nécessite devicon.min.css, voir ma réponse).
// La clé correspond à `cert.group`.
const issuerIcons: Record<string, string> = {
  aws: 'devicon-amazonwebservices-plain-wordmark',
};

/* ────────────────────────────────────────────
   Helpers
   ──────────────────────────────────────────── */

const getConsultLabel = (language: Language): string => {
  switch (language) {
    case 'en':
      return 'View';
    case 'ar':
      return 'عرض';
    default:
      return 'Consulter';
  }
};

const getGroupTitle = (
  group: (typeof certificationGroups)[number],
  language: Language
): string => {
  switch (language) {
    case 'en':
      return group.titleEn;
    case 'ar':
      return group.titleAr;
    default:
      return group.title;
  }
};

/* ────────────────────────────────────────────
   Pastille du logo (blanche, comme sur le modèle)
   ──────────────────────────────────────────── */

const IssuerTile: React.FC<{ group: string }> = ({ group }) => {
  const [failed, setFailed] = useState(false);
  const src = issuerLogos[group];
  const iconClass = issuerIcons[group];
  const Fallback = group === 'aws' ? Cloud : GraduationCap;

  let content: React.ReactNode;
  if (src && !failed) {
    // 1. Fichier de logo fourni
    content = (
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-3/4 w-3/4 object-contain"
      />
    );
  } else if (iconClass) {
    // 2. Icône Devicon
    content = <i className={`${iconClass} text-4xl md:text-5xl text-gray-900`} />;
  } else {
    // 3. Icône neutre
    content = <Fallback className="h-8 w-8 md:h-9 md:w-9 text-coral" />;
  }

  return (
    <div
      className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white border border-coral/20 shadow-sm"
      aria-hidden="true"
    >
      {content}
    </div>
  );
};

/* ────────────────────────────────────────────
   Carte de certification
   ──────────────────────────────────────────── */

interface CardProps {
  cert: Certification;
  issuer: string;
  language: Language;
  index: number;
  reduce: boolean;
}

const CertificationCard: React.FC<CardProps> = ({ cert, issuer, language, index, reduce }) => (
  <motion.li
    {...(reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: (index % 2) * 0.1, ease: 'easeOut' as const },
          viewport: { once: true, amount: 0.2 },
        })}
    whileHover={reduce ? undefined : { y: -4 }}
    className="flex h-full items-center gap-4 md:gap-5 p-4 md:p-5 rounded-2xl border border-coral/15 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm hover:shadow-lg hover:border-coral/40 transition-shadow duration-300"
  >
    <IssuerTile group={cert.group} />

    <div className="min-w-0 flex-1">
      <h3 className="text-base md:text-lg font-bold leading-snug text-gray-900 dark:text-white">
        {cert.title}
      </h3>
      {issuer && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{issuer}</p>}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-sm font-semibold text-coral">{cert.date}</span>
          {cert.duration && (
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {cert.duration}
            </span>
          )}
        </div>

        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-mint hover:text-coral dark:hover:text-coral transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 rounded"
            aria-label={`${getConsultLabel(language)} — ${cert.title}`}
          >
            {getConsultLabel(language)}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  </motion.li>
);

/* ────────────────────────────────────────────
   Section
   ──────────────────────────────────────────── */

const CertificationsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const reduce = !!useReducedMotion();

  const issuerFor = (groupKey: string): string => {
    const group = certificationGroups.find((g) => g.key === groupKey);
    return group ? getGroupTitle(group, language) : '';
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-24 px-4 bg-gradient-to-b from-cream dark:from-gray-900 to-white dark:to-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* Titre */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: -20 },
                whileInView: { opacity: 1, y: 0 },
                transition: { duration: 0.8 },
                viewport: { once: true },
              })}
          className="text-center mb-16"
        >
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> certifications
          </p>
          <h2
            id="certifications-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white"
          >
            {t('education.certificatesTitle')}{' '}
            <span className="text-coral">{t('education.certificatesTitleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Grille à 2 colonnes */}
        <ul className="grid gap-5 md:grid-cols-2">
          {certificationsData.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              issuer={issuerFor(cert.group)}
              language={language}
              index={index}
              reduce={reduce}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CertificationsSection;