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
    title: 'Stagiaire développeuse Full Stack',
    company: 'Syoweb',
    location: 'Marrakech, Maroc',
    period: '22 juin - 31 août 2026',
    type: 'stage',
    description: 'Conception et développement de bout en bout d\'un ERP : RH, congés, départements, projets et tâches.',
    tasks: [
      'Trois rôles (administrateur, superviseur, employé) avec authentification JWT',
      'Pointage automatisé par reconnaissance faciale et géolocalisation GPS, avec calcul des retards, absences et heures supplémentaires',
      'Validation des congés à plusieurs niveaux et calcul automatique des salaires',
      'Déploiement conteneurisé avec Docker',
    ],
    technologies: ['Angular 17', 'Spring Boot 3', 'MySQL', 'JWT', 'Docker', 'face-api.js'],
    icon: '💼',
  },
  {
    title: 'Stagiaire développeuse Web',
    company: 'Triangle Informatique',
    location: 'El Jadida, Maroc',
    period: 'Avr. - Juin 2025',
    type: 'stage',
    description: 'Développement d\'une application de gestion et de suivi des réparations et installations techniques.',
    tasks: [
      'Développement de fonctionnalités de la plateforme web avec Laravel',
      'Réalisation des interfaces utilisateur avec Vue.js',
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
    description: 'Stage alliant support technique et développement d\'une application de gestion de parc automobile en PHP.',
    tasks: [
      'Support technique : diagnostic et résolution des problèmes techniques',
      'Recueil des exigences et rédaction des spécifications avec le département SI',
      'Développement de l\'application de gestion de parc automobile en PHP',
    ],
    technologies: ['PHP'],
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
    title: 'Full-Stack Developer Intern',
    company: 'Syoweb',
    location: 'Marrakech, Morocco',
    period: 'June 22 - August 31, 2026',
    type: 'stage',
    description: 'End-to-end design and development of an ERP: HR, leave, departments, projects and tasks.',
    tasks: [
      'Three roles (administrator, supervisor, employee) with JWT authentication',
      'Automated attendance using facial recognition and GPS geolocation, with calculation of lateness, absences and overtime',
      'Multi-level leave approval and automated salary calculation',
      'Containerized deployment with Docker',
    ],
    technologies: ['Angular 17', 'Spring Boot 3', 'MySQL', 'JWT', 'Docker', 'face-api.js'],
    icon: '💼',
  },
  {
    title: 'Web Developer Intern',
    company: 'Triangle Informatique',
    location: 'El Jadida, Morocco',
    period: 'Apr. - June 2025',
    type: 'stage',
    description: 'Development of an application for managing and tracking technical repairs and installations.',
    tasks: [
      'Development of features for the web platform with Laravel',
      'Building the user interfaces with Vue.js',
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
    description: 'Internship combining technical support and the development of a fleet management application in PHP.',
    tasks: [
      'Technical support: diagnosing and solving technical issues',
      'Requirements gathering and specification writing with the IT department',
      'Development of the fleet management application in PHP',
    ],
    technologies: ['PHP'],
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
    title: 'متدربة مطورة Full Stack',
    company: 'Syoweb',
    location: 'مراكش، المغرب',
    period: '22 يونيو - 31 غشت 2026',
    type: 'stage',
    description: 'تصميم وتطوير نظام ERP متكامل: الموارد البشرية والعطل والأقسام والمشاريع والمهام.',
    tasks: [
      'ثلاثة أدوار (مدير، مشرف، موظف) مع مصادقة JWT',
      'تسجيل الحضور آليًا بالتعرف على الوجه وتحديد الموقع GPS، مع حساب التأخر والغياب والساعات الإضافية',
      'المصادقة متعددة المستويات على العطل والحساب الآلي للأجور',
      'نشر التطبيق في حاويات Docker',
    ],
    technologies: ['Angular 17', 'Spring Boot 3', 'MySQL', 'JWT', 'Docker', 'face-api.js'],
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
      'تطوير وظائف المنصة الإلكترونية باستخدام Laravel',
      'إنجاز واجهات المستخدم باستخدام Vue.js',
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
    description: 'تدريب جمع بين الدعم التقني وتطوير تطبيق لتدبير حظيرة السيارات بلغة PHP.',
    tasks: [
      'الدعم التقني: تشخيص المشاكل التقنية وحلها',
      'جمع المتطلبات وتحرير المواصفات مع قسم نظم المعلومات',
      'تطوير تطبيق تدبير حظيرة السيارات بلغة PHP',
    ],
    technologies: ['PHP'],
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