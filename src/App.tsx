import { useEffect, useState } from 'react';
import { SpotlightBackground } from './components/SpotlightBackground';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { BentoAbout } from './components/BentoAbout';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { AchievementsEducation } from './components/AchievementsEducation';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectItem } from './data/portfolioData';

export function App() {
  const [dark, setDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <SpotlightBackground />

      <Navbar
        dark={dark}
        toggleTheme={() => setDark((d) => !d)}
        openCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        dark={dark}
        toggleTheme={() => setDark((d) => !d)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <main>
        <Hero />
        <BentoAbout />
        <SkillsMatrix />
        <ProjectsShowcase
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <AchievementsEducation />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
