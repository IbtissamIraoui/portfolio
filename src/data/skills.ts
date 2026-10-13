/**
 * Skills data organized by category.
 * Each skill has a name and a Devicon icon class (https://devicon.dev/).
 * To add a skill, just append to the appropriate category array.
 */

export interface Skill {
  name: string;
  icon: string; // Devicon class, e.g. "devicon-java-plain"
}

export interface SkillCategory {
  id: string;
  label: string;
  labelEn: string;
  labelAr: string;
  color: string; // Tailwind gradient or text color for the subtitle
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming Languages',
    labelEn: 'Programming Languages',
    labelAr: 'لغات البرمجة',
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'PHP', icon: 'devicon-php-plain' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    labelEn: 'Backend Development',
    labelAr: 'تطوير الواجهة الخلفية',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Spring Boot', icon: 'devicon-spring-plain' },
      { name: 'Spring Security', icon: 'devicon-spring-plain' },
      { name: 'Java EE', icon: 'devicon-java-plain' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain' },
      { name: 'Laravel', icon: 'devicon-laravel-original' },
      { name: 'Django', icon: 'devicon-django-plain' },
      { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    labelEn: 'Frontend Development',
    labelAr: 'تطوير الواجهة الأمامية',
    color: 'from-sky-500 to-cyan-500',
    skills: [
      { name: 'Angular', icon: 'devicon-angular-plain' },
      { name: 'React', icon: 'devicon-react-original' },
      { name: 'Vue.js', icon: 'devicon-vuejs-plain' },
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain' },
      { name: 'Streamlit', icon: 'devicon-streamlit-plain' },
    ],
  },
  {
    id: 'databases',
    label: 'Bases de données',
    labelEn: 'Databases',
    labelAr: 'قواعد البيانات',
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'MySQL', icon: 'devicon-mysql-plain' },
      { name: 'Oracle', icon: 'devicon-oracle-original' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'Neo4j', icon: 'devicon-neo4j-plain' },
      { name: 'ChromaDB', icon: 'devicon-python-plain' }, // No dedicated devicon, use Python icon
    ],
  },
  {
    id: 'devops',
    label: 'DevOps / Outils',
    labelEn: 'DevOps / Tools',
    labelAr: 'DevOps / الأدوات',
    color: 'from-rose-500 to-pink-500',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Linux', icon: 'devicon-linux-plain' },
      { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark' },
      { name: 'Azure', icon: 'devicon-azure-plain' },
    ],
  },
];
