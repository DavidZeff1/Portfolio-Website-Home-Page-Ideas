import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Users, Target, Palette, Layout } from 'lucide-react';

interface CaseStudyProps {
  projectId: number;
  onBack: () => void;
}

export function CaseStudy({ projectId, onBack }: CaseStudyProps) {
  const projectData: Record<number, any> = {
    1: {
      title: 'HealthTrack Pro',
      category: 'Mobile App Design',
      year: '2024',
      duration: '4 months',
      role: 'Lead Product Designer',
      team: 'Designer, 2 Engineers, Product Manager',
      overview: 'HealthTrack Pro is a comprehensive health monitoring application designed to help users track their wellness journey with intuitive data visualization and personalized insights.',
      problem: 'Users found existing health apps overwhelming with too much data and complicated interfaces. They needed a simple way to understand their health metrics without feeling lost in numbers and charts.',
      goals: [
        'Simplify health data visualization',
        'Increase user engagement with daily tracking',
        'Make health insights accessible to all ages',
        'Reduce cognitive load during data entry'
      ],
      research: {
        methods: ['User interviews (20 participants)', 'Competitive analysis', 'Survey (500+ responses)', 'Usability testing'],
        insights: [
          'Users want to see trends, not just raw numbers',
          '70% of users abandon apps after seeing complex dashboards',
          'Older adults prefer larger text and simpler navigation',
          'Visual progress indicators motivate consistent usage'
        ]
      },
      personas: [
        {
          name: 'Sarah, 34',
          role: 'Busy Professional',
          goal: 'Track fitness goals while managing work-life balance',
          pain: 'No time for complex health tracking'
        },
        {
          name: 'Michael, 58',
          role: 'Health-Conscious Retiree',
          goal: 'Monitor chronic conditions with ease',
          pain: 'Difficulty understanding medical data'
        }
      ],
      designSystem: {
        colors: ['#0EA5E9', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'],
        principles: ['Clarity', 'Simplicity', 'Accessibility', 'Consistency']
      },
      solution: 'We created a streamlined interface that prioritizes the most important health metrics while keeping detailed data accessible. The design uses clear visualizations and progressive disclosure to prevent information overload.',
      features: [
        {
          title: 'Smart Dashboard',
          description: 'AI-powered insights highlight what matters most to each user'
        },
        {
          title: 'Quick Logging',
          description: 'Record health data in under 10 seconds with smart defaults'
        },
        {
          title: 'Visual Progress',
          description: 'Beautiful charts show trends at a glance'
        },
        {
          title: 'Personalized Goals',
          description: 'Set custom targets and receive gentle reminders'
        }
      ],
      impact: [
        '45% increase in daily active users',
        '4.8 star rating on app stores',
        '60% improvement in task completion rate',
        '80% reduction in onboarding time'
      ],
      image: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODY2NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      researchImage: 'https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      wireframeImage: 'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      designSystemImage: 'https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    2: {
      title: 'Design Studio Platform',
      category: 'Web Application',
      year: '2024',
      duration: '6 months',
      role: 'Product Designer',
      team: 'Designer, 3 Engineers, Product Manager',
      overview: 'A collaborative workspace for creative teams to manage projects, share assets, and streamline their design workflow in one unified platform.',
      problem: 'Design teams were using multiple disconnected tools, leading to confusion, version control issues, and wasted time searching for assets. Teams reported spending up to 30% of their workday just trying to locate files and coordinate with teammates across different platforms.',
      goals: [
        'Unify design workflow in one platform',
        'Improve team collaboration and real-time feedback',
        'Reduce time searching for assets by 50%',
        'Simplify version control and asset management',
        'Create an intuitive interface that requires minimal training'
      ],
      challenge: {
        title: 'What\'s the main challenge?',
        description: 'How might we create a unified platform that seamlessly integrates project management, asset libraries, and real-time collaboration without overwhelming users with complexity or requiring them to change their existing workflows drastically?'
      },
      research: {
        methods: ['Team interviews (15 design teams)', 'Workflow analysis', 'Tool audit', 'Competitive analysis', 'Beta testing with 50+ users'],
        insights: [
          'Teams use average of 7 different tools daily',
          'Asset discovery takes 30% of work time',
          'Version conflicts cause project delays',
          'Real-time collaboration is essential',
          '85% of users prefer visual organization over lists',
          'Mobile access is critical for reviewing work on-the-go'
        ],
        quotes: [
          {
            text: 'I spend more time looking for files than actually designing',
            author: 'Senior Designer, Tech Company'
          },
          {
            text: 'We need everything in one place. Switching between tools kills our momentum',
            author: 'Creative Director, Agency'
          }
        ]
      },
      personas: [
        {
          name: 'Alex Chen',
          age: 29,
          role: 'Creative Director',
          bio: 'Oversees 3 design teams working on multiple projects simultaneously',
          goal: 'Oversee multiple projects and ensure brand consistency across all deliverables',
          pain: 'Difficult to track project status across teams and maintain design quality',
          needs: ['Dashboard overview of all projects', 'Quick approval workflow', 'Brand asset library'],
          photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=400'
        },
        {
          name: 'Jamie Rodriguez',
          age: 25,
          role: 'Junior Designer',
          bio: 'Recently joined the team and learning project workflows',
          goal: 'Access brand assets quickly and collaborate efficiently with senior designers',
          pain: 'Overwhelmed by scattered tools and resources, unclear where to find things',
          needs: ['Clear onboarding', 'Easy asset search', 'Real-time feedback'],
          photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NzkwOTA2M3ww&ixlib=rb-4.1.0&q=80&w=400'
        },
        {
          name: 'Sam Park',
          age: 32,
          role: 'Product Designer',
          bio: 'Works remotely and collaborates with distributed teams',
          goal: 'Seamlessly collaborate with team members across different time zones',
          pain: 'Version conflicts and lack of context when reviewing asynchronous feedback',
          needs: ['Version history', 'Comment threads', 'Async collaboration tools'],
          photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=400'
        }
      ],
      designProcess: [
        {
          phase: 'Research',
          description: 'Conducted 15 team interviews and workflow analysis to understand pain points',
          duration: '2 weeks'
        },
        {
          phase: 'Ideation',
          description: 'Created multiple concepts and tested information architecture with card sorting',
          duration: '3 weeks'
        },
        {
          phase: 'Wireframing',
          description: 'Developed low-fidelity wireframes and iterated based on team feedback',
          duration: '2 weeks'
        },
        {
          phase: 'Prototyping',
          description: 'Built high-fidelity prototypes and conducted usability testing',
          duration: '4 weeks'
        },
        {
          phase: 'Testing',
          description: 'Beta testing with 50+ users and iterative improvements',
          duration: '3 weeks'
        },
        {
          phase: 'Launch',
          description: 'Rolled out to teams with comprehensive onboarding materials',
          duration: '2 weeks'
        }
      ],
      designSystem: {
        colors: ['#0A7CFF', '#FF6B35', '#FFD23F', '#00D9B5', '#6366F1'],
        colorNames: ['Primary Blue', 'Accent Orange', 'Warning Yellow', 'Success Green', 'Purple'],
        typography: {
          heading: 'Inter Bold',
          body: 'Inter Regular',
          sizes: ['12px', '14px', '16px', '18px', '24px', '32px', '48px']
        },
        principles: ['Collaboration', 'Efficiency', 'Organization', 'Flexibility'],
        components: ['Button', 'Card', 'Input', 'Modal', 'Sidebar', 'Navigation', 'Asset Grid', 'Comment Thread']
      },
      solution: 'We built an all-in-one platform that integrates project management, asset libraries, and real-time collaboration. The interface prioritizes clarity and quick access to frequently used features, with a visual-first approach that lets teams see their work at a glance.',
      features: [
        {
          title: 'Unified Workspace',
          description: 'All tools and assets in one organized interface with customizable layouts',
          icon: '🏠'
        },
        {
          title: 'Smart Search',
          description: 'Find any asset in seconds with AI-powered search and filters',
          icon: '🔍'
        },
        {
          title: 'Live Collaboration',
          description: 'Real-time editing and commenting for seamless teamwork',
          icon: '💬'
        },
        {
          title: 'Version History',
          description: 'Automatic version tracking with easy rollback and comparison',
          icon: '🕐'
        },
        {
          title: 'Asset Library',
          description: 'Centralized brand assets with tags, collections, and permissions',
          icon: '📚'
        },
        {
          title: 'Mobile Access',
          description: 'Review and approve work from anywhere with mobile app',
          icon: '📱'
        }
      ],
      wireframes: {
        description: 'Early wireframes focused on information architecture and core workflows',
        images: [
          'https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
        ]
      },
      finalDesigns: {
        description: 'High-fidelity screens showing the complete user experience',
        screens: [
          {
            title: 'Dashboard',
            description: 'Overview of all active projects with quick actions',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            title: 'Asset Library',
            description: 'Visual grid of design assets with search and filters',
            image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBhc3NldHN8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            title: 'Collaboration View',
            description: 'Real-time commenting and feedback on designs',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ]
      },
      impact: [
        '30% reduction in project delivery time',
        '500+ teams onboarded in first 6 months',
        '85% user retention rate',
        '92% would recommend to other teams',
        '50% decrease in tool switching',
        '4.9/5 average user satisfaction score'
      ],
      testimonials: [
        {
          text: 'This platform transformed how our team works. Everything we need is finally in one place.',
          author: 'Sarah Johnson, Design Lead at TechCorp'
        },
        {
          text: 'The collaboration features alone saved us hours every week. Game changer.',
          author: 'Marcus Liu, Creative Director'
        }
      ],
      image: 'https://images.unsplash.com/photo-1738676524296-364cf18900a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHN0dWRpb3xlbnwxfHx8fDE3Njc4NjQ0NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      researchImage: 'https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      wireframeImage: 'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      designSystemImage: 'https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    3: {
      title: 'Analytics Dashboard',
      category: 'Enterprise Software',
      year: '2023',
      duration: '5 months',
      role: 'Senior UX Designer',
      team: '2 Designers, 4 Engineers, Product Manager',
      overview: 'An enterprise-grade analytics platform that transforms complex data into actionable insights through clear visualization and intelligent reporting.',
      problem: 'Business users struggled to extract meaningful insights from raw data. The existing dashboard was cluttered and required extensive training to use effectively.',
      goals: [
        'Simplify complex data visualization',
        'Reduce training time',
        'Enable self-service analytics',
        'Improve decision-making speed'
      ],
      research: {
        methods: ['Stakeholder interviews', 'Usage analytics', 'Competitor analysis', 'A/B testing'],
        insights: [
          'Users need custom dashboards for different roles',
          'Training takes 2+ weeks for current system',
          'Most features go unused due to complexity',
          'Export functionality is critical for reporting'
        ]
      },
      personas: [
        {
          name: 'David, 42',
          role: 'Business Analyst',
          goal: 'Create comprehensive reports for executive team',
          pain: 'Current tool requires IT support for custom reports'
        },
        {
          name: 'Lisa, 36',
          role: 'Marketing Manager',
          goal: 'Track campaign performance in real-time',
          pain: 'Too many metrics, unclear which matter most'
        }
      ],
      designSystem: {
        colors: ['#0F172A', '#1E293B', '#3B82F6', '#06B6D4', '#10B981'],
        principles: ['Clarity', 'Customization', 'Intelligence', 'Speed']
      },
      solution: 'We redesigned the dashboard with a focus on clarity and customization. Users can now create personalized views, set up automated alerts, and export reports with just a few clicks.',
      features: [
        {
          title: 'Custom Dashboards',
          description: 'Drag-and-drop widgets to create personalized views'
        },
        {
          title: 'Smart Alerts',
          description: 'Automated notifications when metrics hit thresholds'
        },
        {
          title: 'One-Click Export',
          description: 'Generate reports in multiple formats instantly'
        },
        {
          title: 'Predictive Analytics',
          description: 'AI-powered forecasting for better planning'
        }
      ],
      impact: [
        '70% reduction in training time',
        '90% user satisfaction score',
        'Featured in industry publications',
        '2x increase in daily active users'
      ],
      image: 'https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2Nzg1NTI4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      researchImage: 'https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      wireframeImage: 'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      designSystemImage: 'https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    4: {
      title: 'Workspace Redesign',
      category: 'UX Research',
      year: '2023',
      duration: '3 months',
      role: 'UX Researcher & Designer',
      team: 'Designer, 2 Engineers, Product Manager',
      overview: 'A complete workspace redesign focused on improving productivity and user satisfaction through research-driven design and iterative testing.',
      problem: 'The existing workspace had poor usability scores and users frequently complained about difficulty finding features and completing common tasks.',
      goals: [
        'Improve task success rate',
        'Reduce support tickets',
        'Enhance user satisfaction',
        'Simplify navigation'
      ],
      research: {
        methods: ['Usability testing (30 sessions)', 'Card sorting', 'Heatmap analysis', 'User surveys'],
        insights: [
          'Navigation structure confused 65% of users',
          'Key features were hidden in menus',
          'Mobile experience was inconsistent',
          'Users wanted keyboard shortcuts'
        ]
      },
      personas: [
        {
          name: 'Emma, 31',
          role: 'Project Manager',
          goal: 'Efficiently manage team tasks and deadlines',
          pain: 'Takes too long to find and update tasks'
        },
        {
          name: 'Ryan, 27',
          role: 'Developer',
          goal: 'Quick access to tools without context switching',
          pain: 'Prefers keyboard navigation, mouse slows down workflow'
        }
      ],
      designSystem: {
        colors: ['#1F2937', '#4B5563', '#059669', '#3B82F6', '#8B5CF6'],
        principles: ['Efficiency', 'Accessibility', 'Consistency', 'Simplicity']
      },
      solution: 'Through extensive user research, usability testing, and iterative design, we reorganized the information architecture and simplified key workflows.',
      features: [
        {
          title: 'Intuitive Navigation',
          description: 'Redesigned menu structure based on user mental models'
        },
        {
          title: 'Quick Actions',
          description: 'Command palette for keyboard-first workflows'
        },
        {
          title: 'Responsive Design',
          description: 'Consistent experience across all devices'
        },
        {
          title: 'Smart Defaults',
          description: 'Reduced clicks by predicting user needs'
        }
      ],
      impact: [
        '55% improvement in task success rate',
        '40% decrease in support tickets',
        '95% positive feedback in user testing',
        '3x faster task completion'
      ],
      image: 'https://images.unsplash.com/photo-1621743018966-29194999d736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2Nzc4NTA2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      researchImage: 'https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      wireframeImage: 'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      designSystemImage: 'https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  };

  const project = projectData[projectId];

  // Special rendering for Design Studio Platform (project 2)
  if (projectId === 2) {
    return (
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <p className="text-blue-600 font-semibold mb-4">{project.category}</p>
              <h1 className="text-6xl md:text-7xl font-bold text-neutral-900 mb-6">{project.title}</h1>
              <div className="flex justify-center gap-12 text-neutral-600 mb-8">
                <div>
                  <p className="text-sm text-neutral-500">Duration</p>
                  <p className="font-semibold">{project.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Role</p>
                  <p className="font-semibold">{project.role}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Year</p>
                  <p className="font-semibold">{project.year}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full"
              />
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20 px-6">
          <div className="max-w-6xl mx-auto space-y-24">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h2 className="text-4xl font-bold text-neutral-900 mb-6">Overview</h2>
                <p className="text-lg text-neutral-600 leading-relaxed">{project.overview}</p>
              </div>
              <div className="bg-neutral-50 rounded-2xl p-8">
                <h3 className="font-bold text-neutral-900 mb-4">Project Details</h3>
                <div className="space-y-3 text-neutral-600">
                  <p><strong>Team:</strong> {project.team}</p>
                  <p><strong>Duration:</strong> {project.duration}</p>
                  <p><strong>My Role:</strong> {project.role}</p>
                </div>
              </div>
            </motion.div>

            {/* Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-blue-50 rounded-3xl p-12"
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">{project.challenge.title}</h2>
              <p className="text-xl text-neutral-700 leading-relaxed italic">{project.challenge.description}</p>
            </motion.div>

            {/* Problem Statement */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">The Problem</h2>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">{project.problem}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {project.research.quotes.map((quote: any, index: number) => (
                  <div key={index} className="bg-white border-l-4 border-blue-600 p-6 rounded-lg shadow-sm">
                    <p className="text-neutral-700 italic mb-3">"{quote.text}"</p>
                    <p className="text-sm text-neutral-500">— {quote.author}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Goals */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-8">Project Goals</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.goals.map((goal: string, index: number) => (
                  <div key={index} className="flex items-start gap-4 bg-neutral-50 p-6 rounded-xl">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </div>
                    <p className="text-neutral-700 pt-1">{goal}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Research */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-8">Research & Discovery</h2>
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Research Methods</h3>
                <div className="flex flex-wrap gap-3">
                  {project.research.methods.map((method: string, index: number) => (
                    <span key={index} className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Key Insights</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.research.insights.map((insight: string, index: number) => (
                    <div key={index} className="flex items-start gap-3 bg-white border border-neutral-200 p-4 rounded-lg">
                      <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <p className="text-neutral-700">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* User Personas */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-8">User Personas</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {project.personas.map((persona: any, index: number) => (
                  <div key={index} className="bg-white border border-neutral-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                    <div className="w-20 h-20 bg-neutral-200 rounded-full mb-4 overflow-hidden">
                      <img src={persona.photo} alt={persona.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-neutral-900 text-xl mb-1">{persona.name}</h3>
                    <p className="text-blue-600 font-semibold mb-3">{persona.role}, {persona.age}</p>
                    <p className="text-sm text-neutral-600 mb-4">{persona.bio}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-neutral-500 uppercase mb-1">Goal</p>
                        <p className="text-sm text-neutral-700">{persona.goal}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-500 uppercase mb-1">Pain Point</p>
                        <p className="text-sm text-neutral-700">{persona.pain}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-500 uppercase mb-1">Needs</p>
                        <ul className="text-sm text-neutral-700 space-y-1">
                          {persona.needs.map((need: string, i: number) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-blue-600">•</span>
                              <span>{need}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Design Process */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-8">Design Process</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {project.designProcess.map((step: any, index: number) => (
                  <div key={index} className="relative">
                    <div className="bg-neutral-50 rounded-xl p-6 h-full">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                        {index + 1}
                      </div>
                      <h3 className="font-bold text-neutral-900 text-xl mb-2">{step.phase}</h3>
                      <p className="text-neutral-600 mb-3">{step.description}</p>
                      <p className="text-sm text-blue-600 font-semibold">{step.duration}</p>
                    </div>
                    {index < project.designProcess.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-neutral-300" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Wireframes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-4">Wireframes & Iterations</h2>
              <p className="text-lg text-neutral-600 mb-8">{project.wireframes.description}</p>
              <div className="grid md:grid-cols-2 gap-6">
                {project.wireframes.images.map((image: string, index: number) => (
                  <div key={index} className="rounded-2xl overflow-hidden border border-neutral-200">
                    <img src={image} alt={`Wireframe ${index + 1}`} className="w-full" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Design System */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-50 rounded-3xl p-12"
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-8">Design System</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">Color Palette</h3>
                  <div className="flex flex-wrap gap-4">
                    {project.designSystem.colors.map((color: string, index: number) => (
                      <div key={index} className="text-center">
                        <div 
                          className="w-20 h-20 rounded-xl shadow-md mb-2"
                          style={{ backgroundColor: color }}
                        />
                        <p className="text-xs font-mono text-neutral-600">{color}</p>
                        <p className="text-xs text-neutral-500">{project.designSystem.colorNames[index]}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">Typography</h3>
                  <div className="bg-white rounded-xl p-6">
                    <p className="font-bold text-2xl mb-2">{project.designSystem.typography.heading}</p>
                    <p className="text-neutral-600 mb-4">{project.designSystem.typography.body}</p>
                    <div className="flex gap-2">
                      {project.designSystem.typography.sizes.map((size: string, index: number) => (
                        <span key={index} className="px-3 py-1 bg-neutral-100 rounded text-sm">{size}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">Design Principles</h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    {project.designSystem.principles.map((principle: string, index: number) => (
                      <div key={index} className="bg-white rounded-xl p-4 text-center font-semibold text-neutral-900">
                        {principle}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">Components</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.designSystem.components.map((component: string, index: number) => (
                      <span key={index} className="px-4 py-2 bg-white rounded-full text-sm text-neutral-700">
                        {component}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">The Solution</h2>
              <p className="text-xl text-neutral-600 leading-relaxed mb-12">{project.solution}</p>

              <h3 className="text-2xl font-bold text-neutral-900 mb-6">Key Features</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {project.features.map((feature: any, index: number) => (
                  <div key={index} className="bg-white border border-neutral-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="text-4xl mb-3">{feature.icon}</div>
                    <h4 className="font-bold text-neutral-900 text-lg mb-2">{feature.title}</h4>
                    <p className="text-neutral-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Final Designs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-4">Final Designs</h2>
              <p className="text-lg text-neutral-600 mb-8">{project.finalDesigns.description}</p>
              <div className="space-y-12">
                {project.finalDesigns.screens.map((screen: any, index: number) => (
                  <div key={index}>
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">{screen.title}</h3>
                      <p className="text-neutral-600">{screen.description}</p>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                      <img src={screen.image} alt={screen.title} className="w-full" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Impact & Results */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-12 text-white"
            >
              <h2 className="text-4xl font-bold mb-8">Impact & Results</h2>
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {project.impact.map((item: string, index: number) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold mb-2">{item.split(' ')[0]}</div>
                    <p className="text-blue-100">{item.split(' ').slice(1).join(' ')}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Testimonials</h3>
                {project.testimonials.map((testimonial: any, index: number) => (
                  <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                    <p className="text-lg italic mb-3">"{testimonial.text}"</p>
                    <p className="text-blue-200">— {testimonial.author}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Thank You */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center py-12"
            >
              <h2 className="text-5xl font-bold text-neutral-900 mb-6">Thank You For Watching</h2>
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors text-lg"
              >
                View More Projects
                <ExternalLink className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  // Default rendering for other projects
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-neutral-600 mb-4">{project.category}</p>
            <h1 className="text-6xl font-bold text-neutral-900 mb-6">{project.title}</h1>
            <div className="flex gap-8 text-neutral-600 mb-12">
              <div>
                <p className="text-sm text-neutral-500">Year</p>
                <p className="font-semibold">{project.year}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Role</p>
                <p className="font-semibold">{project.role}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl overflow-hidden mb-20"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Overview</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">{project.overview}</p>
          </motion.div>

          {/* Challenge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">The Challenge</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">{project.problem}</p>
          </motion.div>

          {/* Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Goals</h2>
            <ul className="list-disc list-inside text-lg text-neutral-600 leading-relaxed">
              {project.goals.map((goal: string, index: number) => (
                <li key={index}>{goal}</li>
              ))}
            </ul>
          </motion.div>

          {/* Research */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Research</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5" />
                <p className="text-lg text-neutral-600">Methods: {project.research.methods.join(', ')}</p>
              </div>
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5" />
                <p className="text-lg text-neutral-600">Insights:</p>
              </div>
              <ul className="list-disc list-inside text-lg text-neutral-600 leading-relaxed ml-8">
                {project.research.insights.map((insight: string, index: number) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Personas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Personas</h2>
            <div className="space-y-4">
              {project.personas.map((persona: any, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <Users className="w-5 h-5" />
                  <p className="text-lg text-neutral-600">
                    <strong>{persona.name}, {persona.role}</strong>: {persona.goal} - Pain: {persona.pain}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Design System */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Design System</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Palette className="w-5 h-5" />
                <p className="text-lg text-neutral-600">Colors: {project.designSystem.colors.join(', ')}</p>
              </div>
              <div className="flex items-start gap-3">
                <Layout className="w-5 h-5" />
                <p className="text-lg text-neutral-600">Principles: {project.designSystem.principles.join(', ')}</p>
              </div>
            </div>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">The Solution</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">{project.solution}</p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Features</h2>
            <div className="space-y-4">
              {project.features.map((feature: any, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-neutral-900 rounded-full mt-2" />
                  <p className="text-lg text-neutral-600">
                    <strong>{feature.title}</strong>: {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Impact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-50 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Impact</h2>
            <div className="space-y-4">
              {project.impact.map((item: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-neutral-900 rounded-full mt-2" />
                  <p className="text-lg text-neutral-600">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center pt-12"
          >
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors"
            >
              View More Projects
              <ExternalLink className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}