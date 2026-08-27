import { useEffect, useState } from 'react';
import axios from 'axios';

interface Project {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  topics: string[];
  language: string | null;
  stargazers_count: number;
}

interface GitHubProject {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  topics: string[];
  language: string | null;
  stargazers_count: number;
  private: boolean;
}

export const useGitHubProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(
          'https://api.github.com/users/IbtissamIraoui/repos?sort=stars&per_page=100'
        );
        setProjects(response.data.filter((project: GitHubProject) => !project.private));
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch projects');
        console.error(err);
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return { projects, loading, error };
};

export const getProjectCategory = (topics: string[], language: string | null): string[] => {
  const categories: string[] = [];

  const webTechs = ['react', 'vue', 'angular', 'html', 'css', 'javascript', 'typescript', 'frontend', 'web'];
  const backendTechs = ['nodejs', 'laravel', 'php', 'java', 'spring', 'django', 'fastapi', 'backend'];
  const aiTechs = ['ai', 'machine-learning', 'deep-learning', 'tensorflow', 'pytorch', 'rag', 'llm'];
  const networkTechs = ['network', 'security', 'cybersecurity', 'linux', 'devops'];

  const allTopics = [...topics, language?.toLowerCase() || ''].map(t => t.toLowerCase());

  if (allTopics.some(t => webTechs.some(web => t.includes(web)))) {
    categories.push('Web');
  }
  if (allTopics.some(t => backendTechs.some(back => t.includes(back)))) {
    categories.push('Backend');
  }
  if (allTopics.some(t => aiTechs.some(ai => t.includes(ai)))) {
    categories.push('IA');
  }
  if (allTopics.some(t => networkTechs.some(net => t.includes(net)))) {
    categories.push('Réseaux');
  }

  return categories.length > 0 ? categories : ['Autres'];
};