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
    id: 'hayat',
    title: 'Hayat — Suivi de santé pour astronautes',
    description:
      'Tableau de bord de santé pour astronautes : corps en 3D, 5 systèmes suivis et guidage pendant le délai de réponse de la Terre.',
    descriptionEn:
      'Health dashboard for astronauts: a 3D body, 5 tracked systems and guidance during the Earth response delay.',
    descriptionAr:
      'لوحة متابعة صحية لرواد الفضاء: جسم ثلاثي الأبعاد، 5 أنظمة مراقَبة وتوجيه خلال مدة انتظار رد الأرض.',
    detailedDescription: [
      'Corps 3D interactif (rotation, zoom, rayons X) avec des pastilles pour le cœur, les os et muscles, le sommeil, le mental et la vue.',
      'Chaque valeur est comparée à la référence personnelle de l\'astronaute, avec tendances et chronologie de mission.',
      'Scénarios simulés (sommeil dégradé, éruption solaire, troubles de la vue) et indice de santé global.',
    ],
    detailedDescriptionEn: [
      'Interactive 3D body (rotate, zoom, X-ray) with markers for heart, bones and muscles, sleep, mental health and vision.',
      'Each value is compared to the astronaut\'s own baseline, with trends and a mission timeline.',
      'Simulated scenarios (poor sleep, solar flare, vision problems) and an overall health index.',
    ],
    detailedDescriptionAr: [
      'جسم تفاعلي ثلاثي الأبعاد (تدوير، تكبير، أشعة سينية) مع مؤشرات للقلب والعظام والعضلات والنوم والحالة النفسية والبصر.',
      'تُقارَن كل قيمة بالمرجع الشخصي لرائد الفضاء، مع الاتجاهات والخط الزمني للمهمة.',
      'سيناريوهات محاكاة (نوم مضطرب، توهج شمسي، اضطرابات البصر) ومؤشر صحي عام.',
    ],
    category: ['Web', 'Data'],
    badge: 'Projet pédagogique – données fictives',
    badgeEn: 'Educational project – fictional data',
    badgeAr: 'مشروع تعليمي – بيانات افتراضية',
    year: '2026',
    technologies: ['JavaScript', 'Three.js', 'WebGL', 'Data visualization'],
    screenshot: '/screenshots/hayat.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/Hayat',
    demoUrl: 'https://ibtissamiraoui.github.io/Hayat/',
  },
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
      'Recherche dans des PDF (RAG avec LangChain et ChromaDB), Gemini ou Ollama en local, mémoire de conversation et voix.',
    ],
    detailedDescriptionEn: [
      'Chatbot based on a local LLM to answer student questions using school documents.',
      'Processing pipeline, indexing, vector search, and response contextualization.',
      'Search across PDFs (RAG with LangChain and ChromaDB), Gemini or local Ollama, conversation memory and voice.',
    ],
    detailedDescriptionAr: [
      'روبوت محادثة مبني على نموذج لغوي محلي للإجابة على أسئلة الطلاب من وثائق المدرسة.',
      'خط أنابيب المعالجة والفهرسة والبحث المتجهي ووضع الإجابات في سياقها.',
      'البحث في ملفات PDF (RAG باستخدام LangChain وChromaDB)، Gemini أو Ollama محليًا، ذاكرة المحادثة والصوت.',
    ],
    category: ['IA'],
    badge: 'Projet académique – ENSA El Jadida',
    badgeEn: 'Academic project – ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – ENSA الجديدة',
    year: '2025/2026',
    technologies: ['Python', 'LangChain', 'ChromaDB', 'Gemini', 'Ollama', 'Streamlit'],
    screenshot: '/screenshots/chatbot-ensa-rag.png',
    githubUrl: 'https://github.com/IbtissamIraoui/Chatbot-ENSA',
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
    githubUrl: 'https://github.com/IbtissamIraoui/syoweb',
    demoUrl: null,   // Projet d'entreprise, pas de lien public
  },
  {
    id: 'lingualearn',
    title: 'LinguaLearn — Apprentissage des langues',
    description:
      'Application Android d\'apprentissage des langues avec un professeur IA, des quiz notés et la traduction par la caméra.',
    descriptionEn:
      'Android language-learning app with an AI tutor, scored quizzes and camera translation.',
    descriptionAr:
      'تطبيق أندرويد لتعلم اللغات مع أستاذ بالذكاء الاصطناعي واختبارات بالنقاط وترجمة بالكاميرا.',
    detailedDescription: [
      'Professeur IA via Ollama pour converser et s\'entraîner.',
      'Quiz avec scores et traduction de texte par la caméra (ML Kit).',
      'Persistance locale avec Room et architecture MVVM.',
    ],
    detailedDescriptionEn: [
      'AI tutor powered by Ollama to chat and practise.',
      'Quizzes with scores and camera text translation (ML Kit).',
      'Local persistence with Room and an MVVM architecture.',
    ],
    detailedDescriptionAr: [
      'أستاذ بالذكاء الاصطناعي عبر Ollama للمحادثة والتدرّب.',
      'اختبارات بالنقاط وترجمة النصوص بالكاميرا (ML Kit).',
      'تخزين محلي باستخدام Room وبنية MVVM.',
    ],
    category: ['Mobile', 'IA'],
    badge: 'Projet GitHub',
    badgeEn: 'GitHub project',
    badgeAr: 'مشروع على GitHub',
    year: '2026',
    technologies: ['Java', 'Android', 'Ollama', 'ML Kit', 'Room', 'MVVM', 'Retrofit'],
    screenshot: '/screenshots/lingualearn.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/lingualearn',
    demoUrl: null,
  },
  {
    id: 'yallah-nla3bo',
    title: 'Yallah Nla3bo — Matchs de foot',
    description:
      'Application mobile pour organiser et rejoindre des matchs de foot près de chez soi.',
    descriptionEn:
      'Mobile app to organise and join football matches nearby.',
    descriptionAr:
      'تطبيق محمول لتنظيم مباريات كرة القدم القريبة والانضمام إليها.',
    detailedDescription: [
      'Application React Native (Expo) pour créer un match, le trouver près de chez soi et le rejoindre.',
      'API Node.js / Express avec MongoDB et authentification JWT.',
    ],
    detailedDescriptionEn: [
      'React Native (Expo) app to create a match, find one nearby and join it.',
      'Node.js / Express API with MongoDB and JWT authentication.',
    ],
    detailedDescriptionAr: [
      'تطبيق React Native (Expo) لإنشاء مباراة والعثور على مباراة قريبة والانضمام إليها.',
      'واجهة برمجة Node.js / Express مع MongoDB ومصادقة JWT.',
    ],
    category: ['Mobile', 'Full-Stack'],
    badge: 'Projet GitHub',
    badgeEn: 'GitHub project',
    badgeAr: 'مشروع على GitHub',
    year: '2026',
    technologies: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    screenshot: '/screenshots/yallah-nla3bo.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/yallah-nla3bo',
    demoUrl: null,
  },
];

/**
 * Filter categories for the project filter bar.
 * Add or remove categories as needed.
 */
export const projectFilterCategories = ['Tous', 'IA', 'Full-Stack', 'Mobile', 'Web', 'Data', 'Automatisation'];
