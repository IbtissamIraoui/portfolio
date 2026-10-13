import { useEffect } from 'react'
import './index.css'
import { ThemeProvider, LanguageProvider, useTheme } from './contexts'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import WaveDivider from './components/WaveDivider'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ExperienceSection from './sections/ExperienceSection'
import ProjectsSection from './sections/ProjectsSection'
import EducationSection from './sections/EducationSection'
import CertificationsSection from './sections/CertificationsSection'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'

function AppContent() {
  const { theme } = useTheme();

  // Dynamic colors based on theme
  const isDark = theme === 'dark';
  const colors = {
    cream: isDark ? '#1a202c' : '#FCF9EA',       // bg-cream / dark:bg-gray-800
    gray800: isDark ? '#1a202c' : '#f9fafb',       // dark:bg-gray-800 / bg-white-ish
    gray900: isDark ? '#111827' : '#FCF9EA',       // dark:bg-gray-900 / bg-cream
    white: isDark ? '#1f2937' : '#ffffff',          // dark:bg-gray-800 / bg-white
    whiteAlt: isDark ? '#111827' : '#ffffff',       // dark:bg-gray-900 / bg-white
  };

  useEffect(() => {
    // SEO Meta tags
    document.title = 'Ibtissam Iraoui - Développeuse Full-Stack & Administratrice Réseau';
    
    const metaDescription = document.createElement('meta');
    metaDescription.name = 'description';
    metaDescription.content = 'Portfolio professionnel d\'Ibtissam Iraoui, développeuse Full-Stack & administratrice réseau. À la recherche d\'une opportunité de stage PFE.';
    document.head.appendChild(metaDescription);

    const metaKeywords = document.createElement('meta');
    metaKeywords.name = 'keywords';
    metaKeywords.content = 'développeuse, full-stack, réseau, ingénieur, portfolio, stage, IA';
    document.head.appendChild(metaKeywords);
  }, []);

  return (
    <div className="bg-cream dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      <Navbar />
      <main>
        <HeroSection />
        <WaveDivider fillTop={colors.gray900} fillBottom={colors.cream} variant="wave1" />

        <AboutSection />
        <WaveDivider fillTop={colors.cream} fillBottom={colors.gray900} variant="wave2" flip />

        <SkillsSection />
        <WaveDivider fillTop={colors.white} fillBottom={colors.cream} variant="wave3" />

        <ExperienceSection />
        <WaveDivider fillTop={colors.cream} fillBottom={colors.white} variant="wave1" flip />

        <ProjectsSection />
        <WaveDivider fillTop={colors.white} fillBottom={colors.gray900} variant="wave2" />

        <EducationSection />
        <WaveDivider fillTop={colors.cream} fillBottom={colors.white} variant="wave3" flip />

        <CertificationsSection />
        <WaveDivider fillTop={colors.white} fillBottom={colors.whiteAlt} variant="wave1" />

        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
