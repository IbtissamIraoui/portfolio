/**
 * Certifications data — grouped by issuer, sorted from most recent to oldest.
 * Edit this file to add/remove certifications.
 *
 * Fields:
 *  - id:        unique identifier
 *  - title:     certification name
 *  - issuer:    issuing organization
 *  - group:     group key for visual grouping (e.g. 'aws', 'openclassrooms')
 *  - date:      date obtained (displayed as-is)
 *  - duration:  duration if known (e.g. "60 h"), or null
 *  - link:      verification URL (opened in new tab), or null if not available
 */

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  group: string;
  date: string;
  duration: string | null;
  link: string | null;
}

export const certificationsData: Certification[] = [
  // ─── AWS Academy Graduate ───
  {
    id: 'aws-cloud-architecting',
    title: 'Cloud Architecting',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Septembre 2026',
    duration: '60 h',
    link: 'https://www.credly.com/go/x4Re9ogQ', 
  },
  {
    id: 'aws-cloud-developing',
    title: 'Cloud Developing',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Septembre 2026',
    duration: '40 h',
    link: 'https://www.credly.com/go/r1EYAB0u', 
  },
  {
    id: 'aws-cloud-foundations',
    title: 'Cloud Foundations',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Août 2026',
    duration: '20 h',
    link: 'https://www.credly.com/go/0NB51Do5', 
  },
  {
    id: 'aws-ml-foundations',
    title: 'Machine Learning Foundations',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Juillet 2026',
    duration: '20 h',
    link: 'https://www.credly.com/go/W74gLk4g', // TODO: ajouter le lien Credly
  },
  {
    id: 'aws-ml-nlp',
    title: 'Machine Learning for Natural Language Processing (ML for NLP)',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Juillet 2026',
    duration: '20 h',
    link: 'https://www.credly.com/go/XuOgjixy', // TODO: ajouter le lien Credly
  },
  {
    id: 'aws-genai-foundations',
    title: 'Generative AI Foundations',
    issuer: 'AWS Academy Graduate',
    group: 'aws',
    date: 'Juin 2026',
    duration: '12 h',
    link: 'https://www.credly.com/badges/ba0c9557-b174-41c3-8aed-cb0e354aae94', // TODO: ajouter le lien Credly
  },

  // ─── OpenClassrooms ───
  {
    id: 'oc-java-cpp',
    title: 'Programmation Java et C++',
    issuer: 'OpenClassrooms',
    group: 'openclassrooms',
    date: '2023',
    duration: null,
    link: null, // TODO: ajouter le lien du certificat
  },
];

/**
 * Groups for displaying certifications, in display order.
 */
export const certificationGroups = [
  {
    key: 'aws',
    title: 'AWS Academy Graduate',
    titleEn: 'AWS Academy Graduate',
    titleAr: 'AWS Academy Graduate',
    subtitle: 'Vérifiable sur Credly',
    subtitleEn: 'Verifiable on Credly',
    subtitleAr: 'يمكن التحقق منها على Credly',
  },
  {
    key: 'openclassrooms',
    title: 'OpenClassrooms',
    titleEn: 'OpenClassrooms',
    titleAr: 'OpenClassrooms',
    subtitle: null,
    subtitleEn: null,
    subtitleAr: null,
  },
];
