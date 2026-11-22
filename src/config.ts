// Configuration personnelle - À mettre à jour avec vos informations
export const config = {
  // Informations personnelles
  name: 'Ibtissam Iraoui',
  title: 'Développeuse Full-Stack & Administratrice Réseau',
  status: 'Étudiante en 2ème année du cycle d\'ingénieur à l\'ENSA El Jadida',
  headline: 'Passionnée par l\'innovation, le développement logiciel et les systèmes.',
  tagline: 'À la recherche d\'une opportunité de stage PFE / technique dans le développement ou l\'IA.',

  // Contact
  email: 'iraouiibtissam05@gmail.com',
  phone: '', // Optionnel
  location: 'El Jadida, Maroc',

  // Réseaux sociaux
  socials: {
    github: 'https://github.com/IbtissamIraoui',
    linkedin: 'https://www.linkedin.com/in/ibtissam-ira', // Source unique : vérifie que c'est bien ton URL
    email: 'mailto:iraouiibtissam05@gmail.com',
  },

  // GitHub API
  githubUsername: 'IbtissamIraoui',
  githubAPIUrl: 'https://api.github.com/users/IbtissamIraoui/repos',

  // CV
  cvLink: '/cv.pdf', // Placer le PDF dans le dossier public

  // Web3Forms - Clé API pour le formulaire de contact
  // Obtenir une clé gratuite sur https://web3forms.com/
  web3formsKey: '1ba3dd19-0cd9-4c56-82be-c1d17c0045ca', // Clé publique (utilisable côté client)

  // Couleurs
  colors: {
    primary: '#FFA4A4', // Corail
    secondary: '#BADFDB', // Menthe
    accent: '#FFBDBD', // Corail clair
    background: '#FCF9EA', // Crème
  },

  // Années d'expérience (pour calcul automatique)
  startYear: 2021, // Année de début d'études/expérience

  // SEO
  siteUrl: 'https://ibtissam-iraoui.netlify.app/',
  siteTitle: 'Ibtissam Iraoui - Portfolio',
  siteDescription: 'Portfolio professionnel de développeuse Full-Stack & administratrice réseau',

  // Projets à exclure (optionnel)
  excludeRepositories: [],

  // Catégories de projets
  projectCategories: {
    Web: ['react', 'vue', 'angular', 'html', 'css', 'javascript', 'typescript', 'frontend', 'web'],
    Backend: ['nodejs', 'laravel', 'php', 'java', 'spring', 'django', 'fastapi', 'backend'],
    IA: ['ai', 'machine-learning', 'deep-learning', 'tensorflow', 'pytorch', 'rag', 'llm'],
    Réseaux: ['network', 'security', 'cybersecurity', 'linux', 'devops'],
  },
};

export default config;
