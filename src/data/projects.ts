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
    id: 'vericlaim',
    title: 'VeriClaim AI — Sinistres auto par agents IA',
    description:
      'Instruction traçable des sinistres automobiles par des agents d\'IA multimodaux (vision, OCR, audio) : chaque décision s\'appuie sur des preuves citées.',
    descriptionEn:
      'Traceable car-insurance claim handling by multimodal AI agents (vision, OCR, audio): every decision rests on cited evidence.',
    descriptionAr:
      'معالجة قابلة للتتبع لملفات حوادث السيارات بواسطة وكلاء ذكاء اصطناعي متعددي الوسائط (رؤية، OCR، صوت): كل قرار يستند إلى أدلة موثقة.',
    detailedDescription: [
      'Agents spécialisés en parallèle avec LangGraph : vision (OpenCV et modèle de vision), documents (OCR local RapidOCR) et audio (transcription horodatée).',
      'EvidenceStore : chaque preuve est citée jusqu\'à sa source, avec signaux de risque expliqués, arbitre déterministe et revue humaine.',
      'Réalisé pour l\'AXA HackShield Graduate Hackathon 2026 (track Data & AI) : 165 tests backend (pytest) et 60 tests de bout en bout (Playwright).',
    ],
    detailedDescriptionEn: [
      'Specialised agents running in parallel with LangGraph: vision (OpenCV and a vision model), documents (local RapidOCR) and audio (timestamped transcription).',
      'EvidenceStore: every piece of evidence is cited back to its source, with explained risk signals, a deterministic arbiter and human review.',
      'Built for the AXA HackShield Graduate Hackathon 2026 (Data & AI track): 165 backend tests (pytest) and 60 end-to-end tests (Playwright).',
    ],
    detailedDescriptionAr: [
      'وكلاء متخصصون يعملون بالتوازي عبر LangGraph: الرؤية (OpenCV ونموذج رؤية)، الوثائق (OCR محلي RapidOCR) والصوت (تفريغ مؤرخ).',
      'EvidenceStore: كل دليل موثق حتى مصدره، مع إشارات مخاطر مفسرة وحَكَم حتمي ومراجعة بشرية.',
      'أُنجز لهاكاثون AXA HackShield Graduate 2026 (مسار Data & AI): 165 اختبارًا للخلفية (pytest) و60 اختبارًا شاملًا (Playwright).',
    ],
    category: ['IA', 'Full-Stack'],
    badge: 'Hackathon AXA HackShield 2026',
    badgeEn: 'AXA HackShield Hackathon 2026',
    badgeAr: 'هاكاثون AXA HackShield 2026',
    year: 'Décembre 2026',
    technologies: ['Python', 'FastAPI', 'LangGraph', 'OpenCV', 'RapidOCR', 'MongoDB', 'Next.js', 'TypeScript', 'Playwright'],
    screenshot: '/screenshots/vericlaim.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/vericlaim-ai-deepvision',
    demoUrl: null,
  },
  {
    id: 'amane',
    title: 'Amane — Plateforme DevSecOps',
    description:
      'Audit de sécurité des applications (note A–F et plan de correction) et détection & réponse aux incidents orientée MITRE ATT&CK.',
    descriptionEn:
      'Application security audit (A–F grade and fix plan) plus MITRE ATT&CK-oriented incident detection and response.',
    descriptionAr:
      'تدقيق أمن التطبيقات (تقييم من A إلى F وخطة تصحيح) واكتشاف الحوادث والاستجابة لها وفق MITRE ATT&CK.',
    detailedDescription: [
      'Amane Audit : analyse du code (Python, JS/TS, PHP, Java), des secrets, des dépendances vulnérables, de Docker et de la CI, avec architecture reconstituée.',
      'Amane Watch : mini SIEM / SOAR, de la collecte des logs à la réponse, avec 17 règles de détection mappées ATT&CK et corrélation en incidents.',
      'Sur le scénario simulé : 18 alertes regroupées en 2 incidents, 0 faux positif ; 191 tests, CI GitHub Actions et Docker non-root.',
    ],
    detailedDescriptionEn: [
      'Amane Audit: analyses code (Python, JS/TS, PHP, Java), secrets, vulnerable dependencies, Docker and CI, and rebuilds the architecture.',
      'Amane Watch: a mini SIEM / SOAR from log collection to response, with 17 ATT&CK-mapped detection rules and incident correlation.',
      'On the simulated scenario: 18 alerts grouped into 2 incidents, 0 false positives; 191 tests, GitHub Actions CI and a non-root Docker image.',
    ],
    detailedDescriptionAr: [
      'Amane Audit: تحليل الشيفرة (Python وJS/TS وPHP وJava) والأسرار والتبعيات المعرضة للثغرات وDocker وCI، مع إعادة بناء البنية.',
      'Amane Watch: نظام SIEM / SOAR مصغر من جمع السجلات إلى الاستجابة، مع 17 قاعدة اكتشاف مرتبطة بـ ATT&CK وربط التنبيهات في حوادث.',
      'في السيناريو المحاكى: 18 تنبيهًا مجمعة في حادثين، دون أي إنذار كاذب؛ 191 اختبارًا وCI عبر GitHub Actions وصورة Docker دون صلاحيات root.',
    ],
    category: ['Sécurité'],
    badge: 'Projet académique – SecOps, ENSA El Jadida',
    badgeEn: 'Academic project – SecOps, ENSA El Jadida',
    badgeAr: 'مشروع أكاديمي – SecOps، ENSA الجديدة',
    year: '2026',
    technologies: ['Python', 'FastAPI', 'MITRE ATT&CK', 'OWASP', 'SIEM / SOAR', 'Docker', 'GitHub Actions', 'pytest'],
    screenshot: '/screenshots/aman.svg',
    githubUrl: null, // dépôt privé : ajouter 'https://github.com/IbtissamIraoui/Aman' une fois public
    demoUrl: null,
  },
  {
    id: 'soundscope',
    title: 'SoundScope — Analyse acoustique en temps réel',
    description:
      'Analyse du climat sonore d\'une salle en temps réel : niveau sonore, part d\'information et de bruit par personne, transcription et synthèse IA.',
    descriptionEn:
      'Real-time acoustic analysis of a room: sound level, share of information and noise per person, transcription and AI summary.',
    descriptionAr:
      'تحليل المناخ الصوتي لقاعة في الوقت الفعلي: مستوى الصوت، ونسبة المعلومة والضجيج لكل شخص، والتفريغ النصي والملخص بالذكاء الاصطناعي.',
    detailedDescription: [
      'Un moteur commun : transcription Whisper (et Vosk en direct), identification des voix (MFCC / GMM) et pourcentages par personne.',
      'Trois interfaces : Streamlit, React (web) avec un backend FastAPI, et React Native (mobile).',
      'Projet d\'équipe IoT (4 personnes), avec résumé IA, export CSV et rapport PDF de fin de séance.',
    ],
    detailedDescriptionEn: [
      'One shared engine: Whisper transcription (plus live Vosk captions), speaker identification (MFCC / GMM) and per-person percentages.',
      'Three interfaces: Streamlit, React (web) with a FastAPI backend, and React Native (mobile).',
      'IoT team project (4 people), with AI summary, CSV export and an end-of-session PDF report.',
    ],
    detailedDescriptionAr: [
      'محرك مشترك: تفريغ نصي بـ Whisper (وVosk مباشرة)، والتعرف على الأصوات (MFCC / GMM) ونِسب لكل شخص.',
      'ثلاث واجهات: Streamlit، وReact (ويب) مع خلفية FastAPI، وReact Native (محمول).',
      'مشروع جماعي في إنترنت الأشياء (4 أشخاص)، مع ملخص بالذكاء الاصطناعي وتصدير CSV وتقرير PDF في نهاية الحصة.',
    ],
    category: ['IA', 'Mobile'],
    badge: 'Projet d\'équipe – IoT, ENSA El Jadida',
    badgeEn: 'Team project – IoT, ENSA El Jadida',
    badgeAr: 'مشروع جماعي – إنترنت الأشياء، ENSA الجديدة',
    year: '2026',
    technologies: ['Python', 'Whisper', 'MFCC / GMM', 'FastAPI', 'React', 'React Native', 'Streamlit'],
    screenshot: '/screenshots/soundscope.jpg',
    githubUrl: 'https://github.com/rajaeelkamili/detection-bruit',
    demoUrl: 'https://github.com/rajaeelkamili/detection-bruit/releases/download/demo-video-2026-12-19/SoundScope_demo_5min.mp4',
  },
  {
    id: 'feu-rouge-intelligent',
    title: 'Carrefour intelligent — Feux ESP32, SUMO et DQN',
    description:
      'Feux d\'un vrai carrefour d\'El Jadida pilotés par un ESP32 et un agent DQN, testés dans une simulation SUMO du carrefour réel.',
    descriptionEn:
      'Traffic lights of a real El Jadida intersection driven by an ESP32 and a DQN agent, tested in a SUMO simulation of the real crossroads.',
    descriptionAr:
      'إشارات مرور تقاطع حقيقي في الجديدة يتحكم فيها ESP32 ووكيل DQN، مع اختبارها في محاكاة SUMO للتقاطع الحقيقي.',
    detailedDescription: [
      'Maquette ESP32 à 4 feux reliée par un pont Python à SUMO (carte OpenStreetMap, vue satellite en direct), en HTTP ou en MQTT.',
      'Agent Double DQN écrit avec numpy : attente moyenne de 10,1 s contre 11,2 s pour le cycle fixe (−10 %) en simulation.',
      'Supervision Node-RED (tableau de bord, historique), alertes WhatsApp via n8n ; projet d\'équipe IoT (4 personnes).',
    ],
    detailedDescriptionEn: [
      'ESP32 model with 4 lights linked by a Python bridge to SUMO (OpenStreetMap map, live satellite view), over HTTP or MQTT.',
      'Double DQN agent written with numpy: 10.1 s average wait versus 11.2 s for the fixed cycle (−10%) in simulation.',
      'Node-RED supervision (dashboard, history), WhatsApp alerts through n8n; IoT team project (4 people).',
    ],
    detailedDescriptionAr: [
      'نموذج ESP32 بأربع إشارات مرتبط عبر جسر Python بمحاكاة SUMO (خريطة OpenStreetMap وعرض بالأقمار الصناعية مباشرة)، عبر HTTP أو MQTT.',
      'وكيل Double DQN مكتوب بـ numpy: متوسط انتظار 10,1 ث مقابل 11,2 ث للدورة الثابتة (−10٪) في المحاكاة.',
      'مراقبة عبر Node-RED (لوحة متابعة وسجل) وتنبيهات واتساب عبر n8n؛ مشروع جماعي في إنترنت الأشياء (4 أشخاص).',
    ],
    category: ['IA', 'Data', 'Automatisation'],
    badge: 'Projet d\'équipe – IoT, ENSA El Jadida',
    badgeEn: 'Team project – IoT, ENSA El Jadida',
    badgeAr: 'مشروع جماعي – إنترنت الأشياء، ENSA الجديدة',
    year: '2026',
    technologies: ['ESP32', 'Python', 'SUMO', 'DQN (numpy)', 'MQTT', 'Node-RED', 'n8n'],
    screenshot: '/screenshots/feu-rouge.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/feu-rouge-inteligent',
    demoUrl: 'https://github.com/IbtissamIraoui/feu-rouge-inteligent/blob/master/demo/demo_carrefour_intelligent.mp4',
  },
  {
    id: 'alya-skin-odoo',
    title: 'Alya Skin — E-commerce Odoo 19 avec magasin 3D',
    description:
      'Parapharmacie en ligne fictive sous Odoo 19 : magasin à visiter en 3D, analyse de peau par IA et réapprovisionnement intelligent.',
    descriptionEn:
      'Fictional online skincare pharmacy on Odoo 19: a walk-through 3D store, AI skin analysis and smart replenishment.',
    descriptionAr:
      'متجر إلكتروني تجريبي لمستحضرات العناية بالبشرة على Odoo 19: متجر ثلاثي الأبعاد، وتحليل للبشرة بالذكاء الاصطناعي، وإعادة تموين ذكية.',
    detailedDescription: [
      'Cinq modules Odoo sur mesure en Python, reliés au stock, aux ventes, aux achats et au site web (PostgreSQL 15).',
      'Visite 3D à la première personne avec Three.js : rayons, fiches produits avec stock réel, panier et caisse.',
      'Analyse de peau cosmétique par IA (Gemini) avec consentement, routine personnalisée et rapport PDF ; la photo n\'est jamais enregistrée.',
      'Réapprovisionnement : seuils dynamiques, analyse ABC, choix du meilleur fournisseur et demandes de prix.',
    ],
    detailedDescriptionEn: [
      'Five custom Odoo modules in Python, connected to stock, sales, purchasing and the website (PostgreSQL 15).',
      'First-person 3D visit with Three.js: aisles, product sheets with live stock, cart and checkout.',
      'AI cosmetic skin analysis (Gemini) with consent, a personalised routine and a PDF report; the photo is never stored.',
      'Replenishment: dynamic thresholds, ABC analysis, best-supplier choice and requests for quotation.',
    ],
    detailedDescriptionAr: [
      'خمس وحدات Odoo مخصصة بلغة Python، مرتبطة بالمخزون والمبيعات والمشتريات والموقع (PostgreSQL 15).',
      'زيارة ثلاثية الأبعاد من منظور الشخص الأول عبر Three.js: أروقة، وبطاقات منتجات بالمخزون الفعلي، وسلة وصندوق دفع.',
      'تحليل تجميلي للبشرة بالذكاء الاصطناعي (Gemini) بموافقة الزبون، مع روتين مخصص وتقرير PDF؛ ولا تُحفظ الصورة أبدًا.',
      'إعادة التموين: عتبات ديناميكية، وتحليل ABC، واختيار أفضل مورد، وطلبات عروض أسعار.',
    ],
    category: ['Full-Stack', 'IA', 'Web'],
    badge: 'Projet d\'équipe – ERP, ENSA El Jadida',
    badgeEn: 'Team project – ERP, ENSA El Jadida',
    badgeAr: 'مشروع جماعي – ERP، ENSA الجديدة',
    year: '2026',
    technologies: ['Odoo 19', 'Python', 'PostgreSQL', 'JavaScript', 'Three.js', 'Gemini'],
    screenshot: '/screenshots/alya-skin.jpg',
    githubUrl: 'https://github.com/IbtissamIraoui/alya-skin-odoo',
    demoUrl: null,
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
export const projectFilterCategories = ['Tous', 'IA', 'Full-Stack', 'Mobile', 'Web', 'Sécurité', 'Data', 'Automatisation'];
