import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { ProjectsGrid } from './ProjectsGrid';
import { About } from './About';
import { Contact } from './Contact';

interface HomePageProps {
  onProjectClick: (projectId: number) => void;
}

export function HomePage({ onProjectClick }: HomePageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <ProjectsGrid onProjectClick={onProjectClick} />
      <About />
      <Contact />
    </div>
  );
}
