import { useState } from 'react';
import { HomePage } from './components/home/HomePage';
import { CaseStudyRouter } from './components/case-study/CaseStudyRouter';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'project'>('home');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const handleProjectClick = (projectId: number) => {
    setSelectedProject(projectId);
    setCurrentView('project');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedProject(null);
    setTimeout(() => {
      const workSection = document.getElementById('work');
      if (workSection) {
        workSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen">
      {currentView === 'home' ? (
        <HomePage onProjectClick={handleProjectClick} />
      ) : (
        <CaseStudyRouter projectId={selectedProject!} onBack={handleBackToHome} />
      )}
    </div>
  );
}
