export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: 'stage' | 'projet' | 'freelance' | 'emploi';
  description: string;
  tasks: string[];
  technologies: string[];
  icon: string;
}

export const experienceData: ExperienceItem[] = [
  {
    title: 'Stage PFE - Développeuse Full-Stack',
    company: 'À définir',
    location: 'Maroc',
    period: '2025 - En recherche',
    type: 'stage',
    description: 'Recherche active d\'un stage de fin d\'études dans le développement web, l\'IA ou l\'administration systèmes et réseaux.',
    tasks: [
      'Développement d\'applications web modernes',
      'Intégration de solutions IA / Machine Learning',
      'Administration et sécurisation d\'infrastructures',
    ],
    technologies: ['React', 'Node.js', 'Python', 'Docker', 'AWS'],
    icon: '🔍',
  },
  {
    title: 'Projet Académique - Application Web IA',
    company: 'ENSA El Jadida',
    location: 'El Jadida, Maroc',
    period: '2024 - 2025',
    type: 'projet',
    description: 'Conception et développement d\'une application web intégrant des fonctionnalités d\'intelligence artificielle (RAG, LLMs).',
    tasks: [
      'Développement frontend avec React et Tailwind CSS',
      'Mise en place d\'un backend API avec FastAPI',
      'Intégration de modèles LLM et pipeline RAG',
      'Gestion de base de données vectorielle (ChromaDB)',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'ChromaDB', 'LLMs', 'RAG'],
    icon: '🤖',
  },
  {
    title: 'Projet Académique - Système de Gestion Réseau',
    company: 'ENSA El Jadida',
    location: 'El Jadida, Maroc',
    period: '2024',
    type: 'projet',
    description: 'Configuration et administration d\'une infrastructure réseau complète incluant serveurs, routage et sécurité.',
    tasks: [
      'Configuration de serveurs Linux et Windows Server',
      'Mise en place de services DNS, DHCP et Active Directory',
      'Implémentation de firewalls et VPN',
      'Monitoring et documentation de l\'infrastructure',
    ],
    technologies: ['Linux', 'Windows Server', 'TCP/IP', 'VPN', 'Firewall', 'Kali Linux'],
    icon: '🌐',
  },
  {
    title: 'Stage Technique - Développement Web',
    company: 'EST Sidi Bennour',
    location: 'Sidi Bennour, Maroc',
    period: '2023',
    type: 'stage',
    description: 'Stage de fin d\'études DUT : développement d\'une application web de gestion avec Laravel et MySQL.',
    tasks: [
      'Analyse des besoins et conception de la base de données',
      'Développement backend avec Laravel (PHP)',
      'Création d\'interfaces utilisateur responsives',
      'Tests et déploiement de l\'application',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    icon: '💼',
  },
];

export const experienceDataEn: ExperienceItem[] = [
  {
    title: 'Final Year Internship - Full-Stack Developer',
    company: 'To be determined',
    location: 'Morocco',
    period: '2025 - Seeking',
    type: 'stage',
    description: 'Actively seeking a final year internship in web development, AI, or systems and network administration.',
    tasks: [
      'Modern web application development',
      'AI / Machine Learning solution integration',
      'Infrastructure administration and security',
    ],
    technologies: ['React', 'Node.js', 'Python', 'Docker', 'AWS'],
    icon: '🔍',
  },
  {
    title: 'Academic Project - AI Web Application',
    company: 'ENSA El Jadida',
    location: 'El Jadida, Morocco',
    period: '2024 - 2025',
    type: 'projet',
    description: 'Design and development of a web application integrating artificial intelligence features (RAG, LLMs).',
    tasks: [
      'Frontend development with React and Tailwind CSS',
      'Backend API setup with FastAPI',
      'LLM model integration and RAG pipeline',
      'Vector database management (ChromaDB)',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'ChromaDB', 'LLMs', 'RAG'],
    icon: '🤖',
  },
  {
    title: 'Academic Project - Network Management System',
    company: 'ENSA El Jadida',
    location: 'El Jadida, Morocco',
    period: '2024',
    type: 'projet',
    description: 'Configuration and administration of a complete network infrastructure including servers, routing, and security.',
    tasks: [
      'Linux and Windows Server configuration',
      'DNS, DHCP, and Active Directory setup',
      'Firewall and VPN implementation',
      'Infrastructure monitoring and documentation',
    ],
    technologies: ['Linux', 'Windows Server', 'TCP/IP', 'VPN', 'Firewall', 'Kali Linux'],
    icon: '🌐',
  },
  {
    title: 'Technical Internship - Web Development',
    company: 'EST Sidi Bennour',
    location: 'Sidi Bennour, Morocco',
    period: '2023',
    type: 'stage',
    description: 'DUT final year internship: development of a management web application with Laravel and MySQL.',
    tasks: [
      'Requirements analysis and database design',
      'Backend development with Laravel (PHP)',
      'Responsive user interface creation',
      'Application testing and deployment',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    icon: '💼',
  },
];

export const experienceDataAr: ExperienceItem[] = [
  {
    title: 'تدريب نهاية الدراسة - مطورة Full-Stack',
    company: 'قيد البحث',
    location: 'المغرب',
    period: '2025 - بحث',
    type: 'stage',
    description: 'بحث نشط عن تدريب نهاية الدراسة في تطوير الويب أو الذكاء الاصطناعي أو إدارة الأنظمة والشبكات.',
    tasks: [
      'تطوير تطبيقات ويب حديثة',
      'دمج حلول الذكاء الاصطناعي',
      'إدارة وتأمين البنية التحتية',
    ],
    technologies: ['React', 'Node.js', 'Python', 'Docker', 'AWS'],
    icon: '🔍',
  },
  {
    title: 'مشروع أكاديمي - تطبيق ويب بالذكاء الاصطناعي',
    company: 'ENSA الجديدة',
    location: 'الجديدة، المغرب',
    period: '2024 - 2025',
    type: 'projet',
    description: 'تصميم وتطوير تطبيق ويب يدمج ميزات الذكاء الاصطناعي (RAG, LLMs).',
    tasks: [
      'تطوير الواجهة الأمامية بـ React و Tailwind CSS',
      'إعداد API خلفي بـ FastAPI',
      'دمج نماذج LLM وخط أنابيب RAG',
      'إدارة قاعدة بيانات متجهية (ChromaDB)',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'ChromaDB', 'LLMs', 'RAG'],
    icon: '🤖',
  },
  {
    title: 'مشروع أكاديمي - نظام إدارة الشبكات',
    company: 'ENSA الجديدة',
    location: 'الجديدة، المغرب',
    period: '2024',
    type: 'projet',
    description: 'تكوين وإدارة بنية تحتية شبكية كاملة تشمل الخوادم والتوجيه والأمان.',
    tasks: [
      'تكوين خوادم Linux و Windows Server',
      'إعداد خدمات DNS و DHCP و Active Directory',
      'تنفيذ جدران الحماية و VPN',
      'مراقبة وتوثيق البنية التحتية',
    ],
    technologies: ['Linux', 'Windows Server', 'TCP/IP', 'VPN', 'Firewall', 'Kali Linux'],
    icon: '🌐',
  },
  {
    title: 'تدريب تقني - تطوير ويب',
    company: 'EST سيدي بنور',
    location: 'سيدي بنور، المغرب',
    period: '2023',
    type: 'stage',
    description: 'تدريب نهاية DUT: تطوير تطبيق ويب للإدارة بـ Laravel و MySQL.',
    tasks: [
      'تحليل الاحتياجات وتصميم قاعدة البيانات',
      'تطوير الواجهة الخلفية بـ Laravel (PHP)',
      'إنشاء واجهات مستخدم متجاوبة',
      'اختبار ونشر التطبيق',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    icon: '💼',
  },
];
