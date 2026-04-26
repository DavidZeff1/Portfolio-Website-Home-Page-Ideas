import project1Image from '../assets/home/project-1-home-ultrasound.png';
import project2Image from '../assets/home/project-2-occupational-therapy.png';
import project3Image from '../assets/home/project-3-website-redesign.png';
import project4Image from '../assets/home/project-4-clinician-dashboard.png';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Home Ultrasound App',
    category: 'Mobile App Design',
    description: 'Guiding users through home ultrasound scans, making them intuitive, and user-friendly.',
    image: project1Image,
    tags: ['UX/UI', 'Mobile', 'Healthcare', 'Medtech', 'B2B2C'],
  },
  {
    id: 2,
    title: 'Occupational Therapy App for Children',
    category: 'Mobile App Design',
    description: 'A workspace for creative teams to manage projects, share assets, and work more efficiently.',
    image: project2Image,
    tags: ['UX/UI', 'Mobile'],
  },
  {
    id: 3,
    title: 'website Redesign',
    category: 'Website Design',
    description: 'A modern website design showcasing the home ultrasound product and its features.',
    image: project3Image,
    tags: ['Web Design', 'UI', 'Product'],
  },
  {
    id: 4,
    title: 'Clinician Review Dashboard',
    category: 'Dashboard & App Design',
    description: 'A centralized dashboard for reviewing patient ultrasound scans and delivering clinical feedback.',
    image: project4Image,
    tags: ['Research', 'UX', 'Redesign'],
  },
];
