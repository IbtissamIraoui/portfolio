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
    title: 'Stage PFE',
    company: 'À définir',
    location: 'Maroc',
    period: 'Février 2027 - En recherche',
    type: 'stage',
    description: 'Recherche active d\'un stage de fin d\'études en développement full stack et intelligence artificielle.',
    tasks: [
      'Développement d\'applications web full stack',
      'Intégration de solutions IA (LLM, RAG, Machine Learning)',
    ],
    technologies: ['Angular', 'Spring Boot', 'Python', 'LLM', 'RAG'],
    icon: '🔍',
  },
  {
    title: 'Stagiaire développeuse Full Stack',
    company: 'Syoweb',
    location: 'Marrakech, Maroc',
    period: '22 juin - 31 août 2026',
    type: 'stage',
    description: 'Développement d\'une application de gestion d\'entreprise avec Angular, Spring Boot et MySQL.',
    tasks: [
      'Gestion des RH, congés, projets, tâches et rôles',
      'Pointage par reconnaissance faciale avec géolocalisation GPS et détection des retards et absences',
      'Validation multi-niveaux des congés et automatisation du calcul des salaires',
    ],
    technologies: ['Angular', 'Spring Boot', 'MySQL', 'Reconnaissance faciale', 'GPS'],
    icon: '💼',
  },
  {
    title: 'Stagiaire développeuse Web',
    company: 'Triangle Informatique',
    location: 'El Jadida, Maroc',
    period: 'Avr. - Juin 2025',
    type: 'stage',
    description: 'Développement d\'une application de gestion des réparations et installations techniques.',
    tasks: [
      'Développement de l\'application avec Laravel et Vue.js',
    ],
    technologies: ['Laravel', 'Vue.js'],
    icon: '💻',
  },
  {
    title: 'Stagiaire développeuse d\'applications',
    company: 'Alliance Darna',
    location: 'Casablanca, Maroc',
    period: 'Avr. - Juin 2024',
    type: 'stage',
    description: 'Participation à la conception d\'une application de gestion de parc automobile.',
    tasks: [
      'Recueil des exigences avec le département SI',
      'Développement de l\'application de gestion de parc automobile',
    ],
    technologies: [],
    icon: '🚗',
  },
  {
    title: 'Stagiaire en service informatique',
    company: 'Cosumar',
    location: 'Sidi Bennour, Maroc',
    period: 'Juil. 2023',
    type: 'stage',
    description: 'Stage au sein du service informatique, axé sur la sécurité réseau.',
    tasks: [
      'Configuration des pare-feu FortiGate pour sécuriser le réseau',
    ],
    technologies: ['FortiGate', 'Pare-feu', 'Sécurité réseau'],
    icon: '🛡️',
  },
];

export const experienceDataEn: ExperienceItem[] = [
  {
    title: 'Final Year Internship (PFE)',
    company: 'To be determined',
    location: 'Morocco',
    period: 'February 2027 - Seeking',
    type: 'stage',
    description: 'Actively seeking a final year internship in full-stack development and artificial intelligence.',
    tasks: [
      'Full-stack web application development',
      'AI solution integration (LLM, RAG, Machine Learning)',
    ],
    technologies: ['Angular', 'Spring Boot', 'Python', 'LLM', 'RAG'],
    icon: '🔍',
  },
  {
    title: 'Full-Stack Developer Intern',
    company: 'Syoweb',
    location: 'Marrakech, Morocco',
    period: 'June 22 - August 31, 2026',
    type: 'stage',
    description: 'Development of a business management application with Angular, Spring Boot and MySQL.',
    tasks: [
      'Management of HR, leave, projects, tasks and roles',
      'Facial recognition attendance with GPS geolocation and detection of lateness and absences',
      'Multi-level leave approval and automated salary calculation',
    ],
    technologies: ['Angular', 'Spring Boot', 'MySQL', 'Facial recognition', 'GPS'],
    icon: '💼',
  },
  {
    title: 'Web Developer Intern',
    company: 'Triangle Informatique',
    location: 'El Jadida, Morocco',
    period: 'Apr. - June 2025',
    type: 'stage',
    description: 'Development of an application for managing technical repairs and installations.',
    tasks: [
      'Application development with Laravel and Vue.js',
    ],
    technologies: ['Laravel', 'Vue.js'],
    icon: '💻',
  },
  {
    title: 'Application Developer Intern',
    company: 'Alliance Darna',
    location: 'Casablanca, Morocco',
    period: 'Apr. - June 2024',
    type: 'stage',
    description: 'Contribution to the design of a fleet management application.',
    tasks: [
      'Requirements gathering with the IT department',
      'Development of the fleet management application',
    ],
    technologies: [],
    icon: '🚗',
  },
  {
    title: 'IT Department Intern',
    company: 'Cosumar',
    location: 'Sidi Bennour, Morocco',
    period: 'July 2023',
    type: 'stage',
    description: 'Internship in the IT department, focused on network security.',
    tasks: [
      'Configuration of FortiGate firewalls to secure the network',
    ],
    technologies: ['FortiGate', 'Firewall', 'Network security'],
    icon: '🛡️',
  },
];

export const experienceDataAr: ExperienceItem[] = [
  {
    title: 'تدريب نهاية الدراسة (PFE)',
    company: 'قيد البحث',
    location: 'المغرب',
    period: 'فبراير 2027 - بحث',
    type: 'stage',
    description: 'بحث نشط عن تدريب نهاية الدراسة في تطوير Full Stack والذكاء الاصطناعي.',
    tasks: [
      'تطوير تطبيقات ويب Full Stack',
      'دمج حلول الذكاء الاصطناعي (LLM, RAG, التعلم الآلي)',
    ],
    technologies: ['Angular', 'Spring Boot', 'Python', 'LLM', 'RAG'],
    icon: '🔍',
  },
  {
    title: 'متدربة مطورة Full Stack',
    company: 'Syoweb',
    location: 'مراكش، المغرب',
    period: '22 يونيو - 31 غشت 2026',
    type: 'stage',
    description: 'تطوير تطبيق لتدبير المقاولة باستخدام Angular و Spring Boot و MySQL.',
    tasks: [
      'تدبير الموارد البشرية والعطل والمشاريع والمهام والأدوار',
      'تسجيل الحضور بالتعرف على الوجه مع تحديد الموقع GPS وكشف التأخر والغياب',
      'المصادقة متعددة المستويات على العطل والحساب الآلي للأجور',
    ],
    technologies: ['Angular', 'Spring Boot', 'MySQL', 'التعرف على الوجه', 'GPS'],
    icon: '💼',
  },
  {
    title: 'متدربة مطورة ويب',
    company: 'Triangle Informatique',
    location: 'الجديدة، المغرب',
    period: 'أبريل - يونيو 2025',
    type: 'stage',
    description: 'تطوير تطبيق لتدبير الإصلاحات والتركيبات التقنية.',
    tasks: [
      'تطوير التطبيق باستخدام Laravel و Vue.js',
    ],
    technologies: ['Laravel', 'Vue.js'],
    icon: '💻',
  },
  {
    title: 'متدربة مطورة تطبيقات',
    company: 'Alliance Darna',
    location: 'الدار البيضاء، المغرب',
    period: 'أبريل - يونيو 2024',
    type: 'stage',
    description: 'المشاركة في تصميم تطبيق لتدبير حظيرة السيارات.',
    tasks: [
      'جمع المتطلبات مع قسم نظم المعلومات',
      'تطوير تطبيق تدبير حظيرة السيارات',
    ],
    technologies: [],
    icon: '🚗',
  },
  {
    title: 'متدربة في مصلحة المعلوميات',
    company: 'Cosumar',
    location: 'سيدي بنور، المغرب',
    period: 'يوليوز 2023',
    type: 'stage',
    description: 'تدريب في مصلحة المعلوميات ركّز على أمن الشبكات.',
    tasks: [
      'إعداد جدران الحماية FortiGate لتأمين الشبكة',
    ],
    technologies: ['FortiGate', 'جدار الحماية', 'أمن الشبكات'],
    icon: '🛡️',
  },
];