import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'fr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  direction: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Traductions centralisées
const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      experience: 'Expériences',
      education: 'Formation',
      contact: 'Contact',
    },
    hero: {
      available: 'Disponible pour un stage PFE — février 2027',
      contactCta: 'Me contacter',
      title: 'Développeuse Full Stack, IA & Automatisation',
      subtitle: 'Élève ingénieure ISIC (Bac+5) à l\'ENSA El Jadida',
      cta: 'Télécharger mon CV',
    },
    about: {
      title: 'À propos de',
      titleHighlight: 'moi',
      intro1: 'Je suis <strong>Ibtissam Iraoui</strong>, élève ingénieure en ISIC à l\'ENSA El Jadida. Je développe des applications web et mobiles de bout en bout, et j\'y intègre de l\'<strong>intelligence artificielle</strong> et de l\'<strong>automatisation</strong> quand elles apportent une vraie valeur.',
      intro2: 'J\'ai notamment conçu un <strong>ERP</strong> chez Syoweb (Angular, Spring Boot, pointage par reconnaissance faciale), un <strong>chatbot RAG</strong> qui s\'appuie sur un LLM local et des <strong>workflows n8n</strong> pour automatiser un e-commerce. Ce qui me motive : partir d\'un besoin concret et livrer un produit qui fonctionne, du modèle de données jusqu\'à l\'interface.',
      description: 'Découvrez mes compétences techniques et mes domaines d\'expertise.',
      highlights: {
        fullstack: { title: 'Développement Full Stack', description: 'Applications web de bout en bout : Angular, React et Vue.js côté front ; Spring Boot, Laravel et Node.js côté back' },
        ai: { title: 'IA & LLM', description: 'Chatbot RAG avec LangChain, ChromaDB et un LLM local (Ollama) ; modèles de Machine Learning et de Deep Learning' },
        automation: { title: 'Automatisation', description: 'Workflows n8n connectés à des API REST et des webhooks pour automatiser des processus métier' },
        mobile: { title: 'Développement mobile', description: 'Applications Android en Java et applications React Native avec Expo' },
        devops: { title: 'Déploiement', description: 'Conteneurisation avec Docker, gestion de versions avec Git et GitHub' },
        teamwork: { title: 'Travail en équipe', description: 'Recueil des besoins, rédaction des spécifications et livraison en équipe' },
      },
      stats: {
        projects: 'Projets',
        experience: 'Années',
        technologies: 'Technos',
      },
    },
    skills: {
      title: 'Mes',
      titleHighlight: 'Compétences',
      frontend: 'Frontend',
      backend: 'Backend',
      devops: 'DevOps',
      mobile: 'Mobile',
      databases: 'Bases de données',
      tools: 'Outils',
      other: 'Autres',
      toolsTitle: 'Outils & Méthodologies',
      programming: 'Langages de programmation',
      backendDevelopment: 'Développement backend',
      frontendDevelopment: 'Développement frontend',
      devopsTools: 'DevOps / Outils',
    },
    projects: {
      title: 'Mes Projets',
      sectionTitle: 'Mes',
      sectionTitleHighlight: 'Projets',
      subtitle: 'Découvrez mes projets récents sur GitHub',
      viewOnGithub: 'Voir sur GitHub',
      viewAll: 'Voir tous mes projets sur GitHub →',
      repository: 'Dépôt',
      all: 'Tous',
      noResults: 'Aucun projet trouvé dans cette catégorie',
      loading: 'Chargement des projets...',
    },
    experience: {
      sectionTitle: 'Mes',
      sectionTitleHighlight: 'Expériences',
      subtitle: 'Mon parcours professionnel et mes stages',
    },
    education: {
      sectionTitle: 'Parcours',
      sectionTitleHighlight: 'Académique',
      title: 'Formation',
      degree: 'Diplôme',
      certificatesTitle: 'Formations &',
      certificatesTitleHighlight: 'Certificats',
      languagesTitle: 'Langues',
      certifications: 'Certifications',
      languages: 'Langues',
      proficiency: 'Maîtrise',
      level: 'Niveau',
      native: 'Natif',
    },
    contact: {
      title: 'Me contacter',
      sectionTitle: 'Parlons',
      sectionTitleHighlight: 'Ensemble',
      subtitle: 'Je suis à la recherche d\'une opportunité de stage. Contactez-moi !',
      methodsTitle: 'Moyens de contact',
      collaborationTitle: '🚀 Intéressée par une collaboration ?',
      collaborationText: 'Je suis open à des offres de stage, freelance ou toute opportunité dans les domaines du développement, des systèmes, du cloud ou de l\'IA.',
      name: 'Votre nom',
      namePlaceholder: 'Entrez votre nom',
      email: 'Votre email',
      emailPlaceholder: 'votre@email.com',
      subject: 'Sujet',
      subjectPlaceholder: 'Sujet de votre message',
      message: 'Message',
      messagePlaceholder: 'Votre message...',
      send: 'Envoyer le message',
      success: '✅ Envoyé !',
      error: 'Erreur lors de l\'envoi du message',
    },
    footer: {
      description: 'Développeuse Full Stack, IA & Automatisation. Passionnée par l\'innovation et la technologie.',
      navigation: 'Navigation',
      followMe: 'Suivez-moi',
      madeWith: 'Fait avec',
      by: 'par Ibtissam',
      rights: 'Tous droits réservés',
      techStack: 'Portfolio créé avec React, Tailwind CSS et Framer Motion',
      links: {
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        experience: 'Expériences',
        education: 'Éducation',
        contact: 'Contact',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      available: 'Available for a final-year internship — February 2027',
      contactCta: 'Contact me',
      title: 'Full Stack, AI & Automation Developer',
      subtitle: 'ISIC engineering student (5-year degree) at ENSA El Jadida',
      cta: 'Download my CV',
    },
    about: {
      title: 'About',
      titleHighlight: 'Me',
      intro1: 'I am <strong>Ibtissam Iraoui</strong>, an ISIC engineering student at ENSA El Jadida. I build web and mobile applications end to end, and I add <strong>artificial intelligence</strong> and <strong>automation</strong> where they bring real value.',
      intro2: 'Among other things, I built an <strong>ERP</strong> at Syoweb (Angular, Spring Boot, facial-recognition attendance), a <strong>RAG chatbot</strong> running on a local LLM, and <strong>n8n workflows</strong> that automate an e-commerce store. What drives me: starting from a concrete need and shipping a product that works, from the data model to the interface.',
      description: 'Discover my technical skills and areas of expertise.',
      highlights: {
        fullstack: { title: 'Full Stack Development', description: 'End-to-end web apps: Angular, React and Vue.js on the front end; Spring Boot, Laravel and Node.js on the back end' },
        ai: { title: 'AI & LLMs', description: 'RAG chatbot with LangChain, ChromaDB and a local LLM (Ollama); Machine Learning and Deep Learning models' },
        automation: { title: 'Automation', description: 'n8n workflows connected to REST APIs and webhooks to automate business processes' },
        mobile: { title: 'Mobile Development', description: 'Android apps in Java and React Native apps with Expo' },
        devops: { title: 'Deployment', description: 'Containerization with Docker, version control with Git and GitHub' },
        teamwork: { title: 'Teamwork', description: 'Gathering requirements, writing specifications and delivering as a team' },
      },
      stats: {
        projects: 'Projects',
        experience: 'Years',
        technologies: 'Tech Stack',
      },
    },
    skills: {
      title: 'My',
      titleHighlight: 'Skills',
      frontend: 'Frontend',
      backend: 'Backend',
      devops: 'DevOps',
      mobile: 'Mobile',
      databases: 'Databases',
      tools: 'Tools',
      other: 'Other',
      toolsTitle: 'Tools & Methodologies',
      programming: 'Programming Languages',
      backendDevelopment: 'Backend Development',
      frontendDevelopment: 'Frontend Development',
      devopsTools: 'DevOps / Tools',
    },
    projects: {
      title: 'My Projects',
      sectionTitle: 'My',
      sectionTitleHighlight: 'Projects',
      subtitle: 'Discover my recent projects on GitHub',
      viewOnGithub: 'View on GitHub',
      viewAll: 'View all my projects on GitHub →',
      repository: 'Repository',
      all: 'All',
      noResults: 'No projects found in this category',
      loading: 'Loading projects...',
    },
    experience: {
      sectionTitle: 'My',
      sectionTitleHighlight: 'Experience',
      subtitle: 'My professional journey and internships',
    },
    education: {
      sectionTitle: 'Academic',
      sectionTitleHighlight: 'Journey',
      title: 'Education',
      degree: 'Degree',
      certificatesTitle: 'Training &',
      certificatesTitleHighlight: 'Certificates',
      languagesTitle: 'Languages',
      certifications: 'Certifications',
      languages: 'Languages',
      proficiency: 'Proficiency',
      level: 'Level',
      native: 'Native',
    },
    contact: {
      title: 'Contact Me',
      sectionTitle: 'Let\'s',
      sectionTitleHighlight: 'Talk',
      subtitle: 'I am looking for an internship opportunity. Contact me!',
      methodsTitle: 'Contact methods',
      collaborationTitle: '🚀 Interested in collaborating?',
      collaborationText: 'I am open to internship offers, freelance work, or any opportunity in development, systems, cloud, or AI.',
      name: 'Your name',
      namePlaceholder: 'Enter your name',
      email: 'Your email',
      emailPlaceholder: 'your@email.com',
      subject: 'Subject',
      subjectPlaceholder: 'Subject of your message',
      message: 'Message',
      messagePlaceholder: 'Your message...',
      send: 'Send message',
      success: '✅ Sent!',
      error: 'Error sending message',
    },
    footer: {
      description: 'Full Stack, AI & Automation Developer. Passionate about innovation and technology.',
      navigation: 'Navigation',
      followMe: 'Follow me',
      madeWith: 'Made with',
      by: 'by Ibtissam',
      rights: 'All rights reserved',
      techStack: 'Portfolio built with React, Tailwind CSS and Framer Motion',
      links: {
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        education: 'Education',
        contact: 'Contact',
      },
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'حول',
      skills: 'المهارات',
      projects: 'المشاريع',
      experience: 'الخبرات',
      education: 'التعليم',
      contact: 'اتصل',
    },
    hero: {
      available: 'متاحة لتدريب نهاية الدراسة — فبراير 2027',
      contactCta: 'تواصلي معي',
      title: 'مطورة Full Stack والذكاء الاصطناعي والأتمتة',
      subtitle: 'طالبة مهندسة ISIC (باك+5) في المدرسة الوطنية للعلوم التطبيقية بالجديدة',
      cta: 'تحميل السيرة الذاتية',
    },
    about: {
      title: 'عن',
      titleHighlight: 'نفسي',
      intro1: 'أنا <strong>ابتسام إراوي</strong>، طالبة مهندسة في تخصص ISIC بالمدرسة الوطنية للعلوم التطبيقية بالجديدة. أطوّر تطبيقات الويب والهاتف من البداية إلى النهاية، وأدمج فيها <strong>الذكاء الاصطناعي</strong> و<strong>الأتمتة</strong> حين تضيف قيمة حقيقية.',
      intro2: 'من بين ما أنجزته: نظام <strong>ERP</strong> لدى Syoweb (Angular و Spring Boot وتسجيل الحضور بالتعرف على الوجه)، و<strong>روبوت محادثة RAG</strong> يعتمد على نموذج لغوي محلي، و<strong>مسارات عمل n8n</strong> لأتمتة متجر إلكتروني. ما يحفزني: الانطلاق من حاجة ملموسة وتسليم منتج يعمل، من نموذج البيانات إلى الواجهة.',
      description: 'اكتشف مهاراتي التقنية ومجالات خبرتي.',
      highlights: {
        fullstack: { title: 'تطوير Full Stack', description: 'تطبيقات ويب متكاملة: Angular و React و Vue.js للواجهة، و Spring Boot و Laravel و Node.js للخلفية' },
        ai: { title: 'الذكاء الاصطناعي والنماذج اللغوية', description: 'روبوت محادثة RAG باستخدام LangChain و ChromaDB ونموذج لغوي محلي (Ollama)، ونماذج التعلم الآلي والتعلم العميق' },
        automation: { title: 'الأتمتة', description: 'مسارات عمل n8n مرتبطة بواجهات REST و webhooks لأتمتة العمليات' },
        mobile: { title: 'تطوير تطبيقات الهاتف', description: 'تطبيقات Android بلغة Java وتطبيقات React Native باستخدام Expo' },
        devops: { title: 'النشر', description: 'الحاويات باستخدام Docker، وإدارة الإصدارات باستخدام Git و GitHub' },
        teamwork: { title: 'العمل الجماعي', description: 'جمع الاحتياجات وكتابة المواصفات والتسليم ضمن فريق' },
      },
      stats: {
        projects: 'المشاريع',
        experience: 'سنوات',
        technologies: 'التقنيات',
      },
    },
    skills: {
      title: '',
      titleHighlight: 'المهارات',
      frontend: 'الواجهة الأمامية',
      backend: 'الواجهة الخلفية',
      devops: 'التطوير والعمليات',
      mobile: 'المحمول',
      databases: 'قواعد البيانات',
      tools: 'الأدوات',
      other: 'أخرى',
      toolsTitle: 'الأدوات والمنهجيات',
      programming: 'لغات البرمجة',
      backendDevelopment: 'تطوير الواجهة الخلفية',
      frontendDevelopment: 'تطوير الواجهة الأمامية',
      devopsTools: 'DevOps / الأدوات',
    },
    projects: {
      title: 'مشاريعي',
      sectionTitle: '',
      sectionTitleHighlight: 'مشاريعي',
      subtitle: 'اكتشف مشاريعي الأخيرة على GitHub',
      viewOnGithub: 'اعرض على GitHub',
      viewAll: 'عرض جميع مشاريعي على GitHub ←',
      repository: 'المستودع',
      all: 'الكل',
      noResults: 'لم يتم العثور على مشاريع في هذه الفئة',
      loading: 'جاري تحميل المشاريع...',
    },
    experience: {
      sectionTitle: '',
      sectionTitleHighlight: 'خبراتي',
      subtitle: 'مساري المهني والتدريب',
    },
    education: {
      sectionTitle: 'المسار',
      sectionTitleHighlight: 'الأكاديمي',
      title: 'التعليم',
      degree: 'الدرجة',
      certificatesTitle: 'التدريب و',
      certificatesTitleHighlight: 'الشهادات',
      languagesTitle: 'اللغات',
      certifications: 'الشهادات',
      languages: 'اللغات',
      proficiency: 'المستوى',
      level: 'المستوى',
      native: 'لغة أم',
    },
    contact: {
      title: 'اتصل بي',
      sectionTitle: 'لنتحدث',
      sectionTitleHighlight: 'معاً',
      subtitle: 'أبحث عن فرصة تدريب. تواصل معي!',
      methodsTitle: 'طرق التواصل',
      collaborationTitle: '🚀 مهتم بالتعاون؟',
      collaborationText: 'أنا منفتحة على عروض التدريب والعمل الحر أو أي فرصة في مجالات التطوير والأنظمة والسحابة أو الذكاء الاصطناعي.',
      name: 'اسمك',
      namePlaceholder: 'أدخل اسمك',
      email: 'بريدك الإلكتروني',
      emailPlaceholder: 'your@email.com',
      subject: 'الموضوع',
      subjectPlaceholder: 'موضوع رسالتك',
      message: 'الرسالة',
      messagePlaceholder: 'رسالتك...',
      send: 'إرسال الرسالة',
      success: '✅ تم الإرسال!',
      error: 'خطأ في إرسال الرسالة',
    },
    footer: {
      description: 'مطورة Full Stack والذكاء الاصطناعي والأتمتة. شغوفة بالابتكار والتكنولوجيا.',
      navigation: 'التنقل',
      followMe: 'تابعني',
      madeWith: 'تم إنشاؤه بـ',
      by: 'بواسطة ابتسام',
      rights: 'جميع الحقوق محفوظة',
      techStack: 'تم إنشاء الموقع باستخدام React و Tailwind CSS و Framer Motion',
      links: {
        about: 'حول',
        skills: 'المهارات',
        projects: 'المشاريع',
        experience: 'الخبرات',
        education: 'التعليم',
        contact: 'اتصل',
      },
    },
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language | null;
    return saved || 'fr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: unknown = translations[language];
    for (const k of keys) {
      value = (value as Record<string, unknown> | undefined)?.[k];
    }
    if (typeof value !== 'string' || value === '') {
      if (import.meta.env.DEV) console.warn(`[i18n] Missing translation key "${key}" for language "${language}"`);
      return key;
    }
    return value;
  };

  const direction = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, direction }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- le hook vit avec son contexte
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
