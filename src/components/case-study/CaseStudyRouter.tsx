import { useEffect } from 'react';
import { HomeUltrasoundCaseStudy } from './HomeUltrasoundCaseStudy';
import { OccupationalTherapyCaseStudy } from './OccupationalTherapyCaseStudy';
import { WebsiteRedesignCaseStudy } from './WebsiteRedesignCaseStudy';
import { ClinicianDashboardCaseStudy } from './ClinicianDashboardCaseStudy';

interface CaseStudyRouterProps {
  projectId: number;
  onBack: () => void;
}

export function CaseStudyRouter({ projectId, onBack }: CaseStudyRouterProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (projectId === 1) {
    return <HomeUltrasoundCaseStudy onBack={onBack} />;
  }
  if (projectId === 2) {
    return <OccupationalTherapyCaseStudy onBack={onBack} />;
  }
  if (projectId === 3) {
    return <WebsiteRedesignCaseStudy onBack={onBack} />;
  }
  if (projectId === 4) {
    return <ClinicianDashboardCaseStudy onBack={onBack} />;
  }
  return null;
}
