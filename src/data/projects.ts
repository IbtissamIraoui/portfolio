/**
 * Projects data — edit this file to add/remove projects.
 *
 * Fields:
 *  - id:               unique string identifier
 *  - title:            project name
 *  - description:      short description (fr)
 *  - descriptionEn:    English description
 *  - descriptionAr:    Arabic description
 *  - detailedDescription: full description for the modal (fr)
 *  - detailedDescriptionEn: full description for the modal (en)
 *  - detailedDescriptionAr: full description for the modal (ar)
 *  - category:         one or more filter categories
 *  - badge:            badge text (e.g. "Projet académique – ENSA El Jadida")
 *  - year:             year or academic period
 *  - technologies:     array of tech names (shown as pills)
 *  - screenshot:       path to a screenshot image (relative to /public). Use null if not available.
 *  - githubUrl:        GitHub repo URL, or null if not yet pushed
 *  - demoUrl:          live demo URL, or null if not available
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  descriptionEn: string;
  descriptionAr: string;
  detailedDescription: string[];
  detailedDescriptionEn: string[];
  detailedDescriptionAr: string[];
  category: string[];
  badge: string;
  badgeEn: string;
  badgeAr: string;
  year: string;
  technologies: string[];
  screenshot: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
}

export const projectsData: Project[] = [
  {
    id: 'chatbot-ensa-rag',
    title: 'Chatbot ENSA — RAG et LLM local',
    description:
      'Chatbot basé sur un LLM local pour répondre aux questions des étudiants à partir des documents de l\'école.',
    descriptionEn:
      'Chatbot based on a local LLM to answer student questions using school documents.',
    descriptionAr:
      'روبوت محادثة مبني على نموذج لغوي محلي للإجابة على أسئلة الطلاب من وثائق المدرسة.',
    detailedDescription: [
      'Chatbot basé sur un LLM local pour répondre aux questions des étudiants à partir des documents de l\'école.',
      'Pipeline de traitement, indexation, recherche vectorielle et contextualisation des réponses.',
    ],
    detailedDescriptionEn: [
      'Chatbot based on a local LLM to answer student questions using school documents.',
      'Processing pipeline, indexing, vector search, and response contextualization.',
    ],
    detailedDescriptionAr: [
      'روبوت محادثة مبني على نموذج لغوي محلي للإجابة على أسئلة الطلاب من وثائق المدرسة.',
      'خط أنابيب المعالجة والفهرسة والبحث المتجهي ووضع الإجابات في سياقها.',
    ],
    category: ['IA'],
    badge: 'Projet académique – ENSA El Jadida',
    badgeEn: 'Academic project – ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – ENSA الجديدة',
    year: '2025/2026',
    technologies: ['LLM local', 'RAG', 'Recherche vectorielle'],
    screenshot: '/screenshots/chatbot-ensa-rag.png',
    githubUrl: null, // TODO: ajouter le lien GitHub
    demoUrl: null,
  },
  {
    id: 'n8n-ecommerce',
    title: 'Automatisation e-commerce avec n8n',
    description:
      'Workflows reliant un site e-commerce et des services externes via API REST et webhooks.',
    descriptionEn:
      'Workflows connecting an e-commerce site and external services via REST API and webhooks.',
    descriptionAr:
      'تدفقات عمل تربط موقع التجارة الإلكترونية بخدمات خارجية عبر API REST و webhooks.',
    detailedDescription: [
      'Workflows reliant un site e-commerce et des services externes via API REST et webhooks.',
    ],
    detailedDescriptionEn: [
      'Workflows connecting an e-commerce site and external services via REST API and webhooks.',
    ],
    detailedDescriptionAr: [
      'تدفقات عمل تربط موقع التجارة الإلكترونية بخدمات خارجية عبر API REST و webhooks.',
    ],
    category: ['Automatisation'],
    badge: 'Projet académique – ENSA El Jadida',
    badgeEn: 'Academic project – ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – ENSA الجديدة',
    year: '2025/2026',
    technologies: ['n8n', 'API REST', 'Webhooks'],
    screenshot: '/screenshots/n8n.png',
    githubUrl: 'https://github.com/pfan8n/n8n_projet.git', 
    demoUrl: null,
  },
  {
    id: 'car-price-prediction',
    title: 'Prédiction du prix des voitures',
    description:
      'Prétraitement des données, création de variables (feature engineering) et comparaison d\'algorithmes de régression pour estimer le prix de voitures d\'occasion.',
    descriptionEn:
      'Data preprocessing, feature engineering, and comparison of regression algorithms to estimate used car prices.',
    descriptionAr:
      'معالجة البيانات وهندسة الميزات ومقارنة خوارزميات الانحدار لتقدير أسعار السيارات المستعملة.',
    detailedDescription: [
      'Prétraitement des données, création de variables (feature engineering) et comparaison d\'algorithmes de régression pour estimer le prix de voitures d\'occasion.',
    ],
    detailedDescriptionEn: [
      'Data preprocessing, feature engineering, and comparison of regression algorithms to estimate used car prices.',
    ],
    detailedDescriptionAr: [
      'معالجة البيانات وهندسة الميزات ومقارنة خوارزميات الانحدار لتقدير أسعار السيارات المستعملة.',
    ],
    category: ['Data', 'IA'],
    badge: 'Projet académique – ENSA El Jadida',
    badgeEn: 'Academic project – ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – ENSA الجديدة',
    year: '2025/2026',
    technologies: ['Machine Learning', 'Régression', 'Feature engineering'],
    screenshot: '/screenshots/car-price-prediction.png',
    githubUrl: null, // TODO: ajouter le lien GitHub
    demoUrl: null,
  },
  {
    id: 'pneumonia-detection',
    title: 'Détection de pneumonie par Deep Learning',
    description:
      'CNN entraîné pour classifier des radiographies thoraciques.',
    descriptionEn:
      'CNN trained to classify chest X-rays.',
    descriptionAr:
      'شبكة عصبية التفافية مدربة لتصنيف صور الأشعة السينية للصدر.',
    detailedDescription: [
      'CNN entraîné pour classifier des radiographies thoraciques.',
    ],
    detailedDescriptionEn: [
      'CNN trained to classify chest X-rays.',
    ],
    detailedDescriptionAr: [
      'شبكة عصبية التفافية مدربة لتصنيف صور الأشعة السينية للصدر.',
    ],
    category: ['IA'],
    badge: 'Projet académique – ENSA El Jadida',
    badgeEn: 'Academic project – ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – ENSA الجديدة',
    year: '2025/2026',
    technologies: ['Deep Learning', 'CNN', 'Imagerie médicale'],
    screenshot: '/screenshots/pneumonia-detection.png',
    githubUrl: null, // TODO: ajouter le lien GitHub
    demoUrl: null,
  },
  {
    id: 'syoweb-erp',
    title: 'Application de gestion d\'entreprise',
    description:
      'Application avec Angular, Spring Boot et MySQL : RH, congés, projets, tâches et rôles.',
    descriptionEn:
      'Application with Angular, Spring Boot and MySQL: HR, leave, projects, tasks, and roles.',
    descriptionAr:
      'تطبيق بـ Angular و Spring Boot و MySQL: الموارد البشرية والإجازات والمشاريع والمهام والأدوار.',
    detailedDescription: [
      'Application avec Angular, Spring Boot et MySQL : RH, congés, projets, tâches et rôles.',
      'Pointage par reconnaissance faciale avec géolocalisation GPS et détection des retards et absences.',
      'Validation multi-niveaux des congés et automatisation du calcul des salaires.',
    ],
    detailedDescriptionEn: [
      'Application with Angular, Spring Boot and MySQL: HR, leave, projects, tasks, and roles.',
      'Facial recognition attendance with GPS geolocation and detection of delays and absences.',
      'Multi-level leave validation and payroll calculation automation.',
    ],
    detailedDescriptionAr: [
      'تطبيق بـ Angular و Spring Boot و MySQL: الموارد البشرية والإجازات والمشاريع والمهام والأدوار.',
      'تسجيل الحضور بالتعرف على الوجه مع تحديد الموقع الجغرافي واكتشاف التأخر والغياب.',
      'التحقق متعدد المستويات من الإجازات وأتمتة حساب الرواتب.',
    ],
    category: ['Full-Stack'],
    badge: 'Projet professionnel – Stage chez Syoweb, Marrakech',
    badgeEn: 'Professional project – Internship at Syoweb, Marrakech',
    badgeAr: 'مشروع مهني – تدريب في Syoweb، مراكش',
    year: '22 juin – 31 août 2026',
    technologies: ['Angular', 'Spring Boot', 'MySQL', 'Reconnaissance faciale', 'GPS'],
    screenshot: '/screenshots/syoweb-erp.png',
    githubUrl: 'https://github.com/IbtissamIraoui/syoweb.git',
    demoUrl: null,   // Projet d'entreprise, pas de lien public
  },
];

/**
 * Filter categories for the project filter bar.
 * Add or remove categories as needed.
 */
export const projectFilterCategories = ['Tous', 'IA', 'Automatisation', 'Data', 'Full-Stack'];
