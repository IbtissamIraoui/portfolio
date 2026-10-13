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
  translationKey: 'programming' | 'backendDevelopment' | 'frontendDevelopment' | 'databases' | 'devopsTools';
  accent: 'coral' | 'mint';
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    translationKey: 'programming',
    accent: 'coral',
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
    translationKey: 'backendDevelopment',
    accent: 'mint',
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
    translationKey: 'frontendDevelopment',
    accent: 'coral',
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
    translationKey: 'databases',
    accent: 'mint',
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
    translationKey: 'devopsTools',
    accent: 'coral',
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
