import { motion } from "motion/react";
import { useEffect } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Users,
  Target,
  Palette,
  Layout,
  Bell,
  Paintbrush,
  Home,
  MessageCircle,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { ClinicianDashboardCaseStudy } from "./ClinicianDashboardCaseStudy";
import project1Image from "figma:asset/87fdff12036eac26c30b00411840801a82edd4d0.png";
import userFlowImage from "figma:asset/e53a527ad4a2182b77f8e9a655921b7e519dbc97.png";
import styleGuideImage from "figma:asset/72625c5fa7870dbee8be488ee6c74c3046215185.png";
import setupFlowImage from "figma:asset/1aabc19abbfe16f8fedf2c736e1a83988f86bb0c.png";
import aboutImage from "figma:asset/d4ad8a4df14558e1638b9deee105108a51756ee4.png";
import icon1 from "figma:asset/0551434bad1b4fd4fc19b1fe6225ad9f1e36301f.png";
import icon2 from "figma:asset/f9ed5b4658f2c40df2a576c09afee46561d388c8.png";
import icon3 from "figma:asset/20bc9af82899e04aad6bd2353cfe86f7f0730a6c.png";
import icon4 from "figma:asset/5e2d5227f6dfe6f19638544c66309563f39fa8bd.png";
import icon5 from "figma:asset/5c6a18d0598cdd5b1b64716f2730fe6b3b8ec08a.png";
import beforeAfterImage from "figma:asset/782b8b56ca3d8d91cc810ca02b62e9a189be3019.png";
import scanningPageImage from "figma:asset/24bd4ce3380dd47093105f2070927b7d3121cef2.png";
import scanningProcessBefore from "figma:asset/d4b6fb960a0cf01fc2b7ea1992c131f6d8e091fb.png";
import scanningProcessAfter from "figma:asset/979eabc862be2bbd63100fcc7ad594c1c62b3ed6.png";
import futureScreen1 from "figma:asset/20ff9629e1c5dc5210f7ed5f8a73b13457508f77.png";
import futureScreen2 from "figma:asset/024f6bf105e0c7385ccc6f998b0ab312fd4af917.png";
import futureScreen3 from "figma:asset/5364a5a2eabaec92e113248a4c0e5da85f9ffbb4.png";
import doctorCharacter from "figma:asset/95d603248935e83c9f7b26e31a28b6ffb70306f0.png";
import lockScreen from "figma:asset/838019d094d7c77288139735cf66e254e7fb6bce.png";
import occupationalTherapyImage from "figma:asset/040011d28c9dc8aa8dc271093541870412f0d7ad.png";
import webDesign1 from "figma:asset/ff39da2b69bb5c60038f876340e4286520b8461c.png";
import webDesign2 from "figma:asset/89045d497397c5572fc1a508d5a989ff13a0f171.png";
import webDesign3 from "figma:asset/59b752cfe465992d23be81eca9089714b26b8c04.png";
import foloApp1 from "figma:asset/67839692481f85d31d013135b3c7d0fe9301c8e3.png";
import foloApp2 from "figma:asset/8566932adbaf709017f5a2e72a5d6e44ecb1afc3.png";
import foloApp3 from "figma:asset/626da5b9293953610ed641208e1f7ab06c41f687.png";
import foloApp4 from "figma:asset/37c98d8c81230f99644d9dd82584dea73fffcb79.png";
import foloApp5 from "figma:asset/0b09309f8c2aab4a4c5a8adbde38bcf6a62b27bc.png";
import clinicianDashboardMain from "figma:asset/97b4f81845f25f5c6d0194e91d99c40a8b02e1e7.png";
import waitingRoomImage from "figma:asset/58901e7edcec33f588f48637c301da28e3bab667.png";
import preSessionImage from "figma:asset/c247b4654150a9e3a405c6f3bafeea022f7104d9.png";
import inSessionUltrasound from "figma:asset/17532f5b7213b5fa9f5653cead40dc7510e6703a.png";
import patientSessionView from "figma:asset/b7accc5bbd12635e3af1707b65b8b352fcf4238e.png";
import patientNotifications from "figma:asset/5cf5c933fc27a4900466184c15898e3e506e021b.png";
import patientQueueView from "figma:asset/f563f4308f90dd32104b05d3d63b15075bc8660e.png";
import patientPreSessionDisconnected from "figma:asset/3f4c82757803197a2cc872d3214985be251ef28f.png";
import patientPreSessionConnected from "figma:asset/139dc1912bc6ec8bf03db063b5ea13fa45275ec3.png";
import patientWaitingScreen from "figma:asset/cc94735596dc9033345d35acd9bc144d91090820.png";

interface CaseStudyProps {
  projectId: number;
  onBack: () => void;
}

export function CaseStudy({
  projectId,
  onBack,
}: CaseStudyProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Target: Target,
      Bell: Bell,
      Paintbrush: Paintbrush,
      Home: Home,
      MessageCircle: MessageCircle,
    };
    const IconComponent = iconMap[iconName];
    return IconComponent ? (
      <IconComponent
        className="w-7 h-7"
        style={{ color: "#FF4B4B" }}
      />
    ) : null;
  };

  const projectData: Record<number, any> = {
    1: {
      title: "Home Ultrasound App",
      category: "Mobile App Design · Medtech B2B2C",
      year: "2024",
      duration: "6 months",
      role: "Main UX/UI Designer",
      team: "UX/UI Designer, Product Manager, Engineers, Clinical Team",
      about:
        "Pulsenmore develops a self-scan home ultrasound device for remote clinical diagnosis during pregnancy. The handheld ultrasound cradle connects to a patient's smartphone, guiding them through an easy self-scan process. The scans detect three key indicators: pulse, amniotic fluid, and fetal movements. These scans are sent to a medical center where clinicians analyze the data. The user receives a response within a few hours through their healthcare provider, enabling online consultations with clinicians.\n\nThis device is designed to provide a seamless experience for patients and healthcare providers, facilitating remote monitoring and timely medical feedback during pregnancy.",
      myGoal:
        "As the main UX/UI Designer at Pulsenmore, my primary goal was to create a more user-friendly application that meets the needs of our users. I aimed to design an interface that is intuitive, visually appealing, and highly functional, ensuring users could effortlessly navigate the app and complete their scanning process without any issues.",
      designProcess: [
        {
          phase: "Insight Gathering",
          activities: ["User Research", "User Interview"],
        },
        {
          phase: "Define",
          activities: ["User Persona", "User Journey Map"],
        },
        {
          phase: "Conceptualize",
          activities: ["Brainstorming", "User Flow"],
        },
        {
          phase: "Design",
          activities: [
            "Wireframes",
            "Visual Design",
            "Prototype",
          ],
        },
        {
          phase: "Test",
          activities: [
            "Check Usability",
            "Survey",
            "Insight Improvements",
          ],
        },
      ],
      problems: [
        {
          title: "Complex Connection Process",
          description:
            "Users found it very difficult to connect the app to the ultrasound device due to a long and complicated process.",
        },
        {
          title: "Frequent Scan Failures",
          description:
            "Performing a scan often failed for various reasons, such as low battery on the phone or device, lack of connection between the phone and device, and insufficient phone storage space.",
        },
        {
          title: "Inconsistent Design",
          description:
            "The app's inconsistent design made it less engaging and less enjoyable to use.",
        },
        {
          title: "Unclear Home Page",
          description:
            "The home page was confusing, with icons that were not easily understood, making it essential for users to understand their purpose.",
        },
        {
          title: "Lack of Support",
          description:
            "When users were unsure of what to do, there were no answers or guidance available within the app.",
        },
      ],
      solutions: [
        {
          title: "Simplified Setup",
          description:
            "I created a clear setup process with visuals, including GIFs and video tutorials, to make it simple and clear.",
          icon: "Target",
        },
        {
          title: "Issue Notifications",
          description:
            "I devised a system to inform users if their phone meets all the requirements for the app to work, simplifying and presenting the issues in a friendlier way.",
          icon: "Bell",
        },
        {
          title: "Consistent Design",
          description:
            "I developed a style guide to ensure a consistent, modern, and engaging design throughout the app.",
          icon: "Paintbrush",
        },
        {
          title: "Clear Home Page",
          description:
            "I redesigned the home page to include clear, understandable icons and ensured critical information was easily accessible.",
          icon: "Home",
        },
        {
          title: "In-App Support Center",
          description:
            "I added a support center within the app to provide users with answers and guidance whenever they encountered issues.",
          icon: "MessageCircle",
        },
      ],
      image: project1Image,
      processImage:
        "https://images.unsplash.com/photo-1587355760421-b9de3226a046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcmVzZWFyY2glMjBkZXNpZ258ZW58MXx8fHwxNzY4ODkyODQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      appImage:
        "https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2ODkwMTQ5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      userImage:
        "https://images.unsplash.com/photo-1656154873053-3f91f819e36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwc21hcnRwaG9uZXxlbnwxfHx8fDE3Njg5OTQwODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      userFlowImage: userFlowImage,
      styleGuideImage: styleGuideImage,
      setupFlowImage: setupFlowImage,
      redesignedScreensImage:
        "https://images.unsplash.com/photo-1627542557169-5ed71c66ed85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBzY3JlZW5zJTIwbW9ja3VwfGVufDF8fHx8MTc2OTAwMjcyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      futureConceptImage:
        "https://images.unsplash.com/photo-1732353216401-fe1d1e6cb826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYXRlZCUyMGNoYXJhY3RlciUyMHR1dG9yaWFsfGVufDF8fHx8MTc2OTAxMjk0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    2: {
      title: "Design Studio Platform",
      category: "Web Application",
      year: "2024",
      duration: "6 months",
      role: "Product Designer",
      team: "Designer, 3 Engineers, Product Manager",
      overview:
        "A collaborative workspace for creative teams to manage projects, share assets, and streamline their design workflow in one unified platform.",
      problem:
        "Design teams were using multiple disconnected tools, leading to confusion, version control issues, and wasted time searching for assets. Teams reported spending up to 30% of their workday just trying to locate files and coordinate with teammates across different platforms.",
      goals: [
        "Unify design workflow in one platform",
        "Improve team collaboration and real-time feedback",
        "Reduce time searching for assets by 50%",
        "Simplify version control and asset management",
        "Create an intuitive interface that requires minimal training",
      ],
      challenge: {
        title: "What's the main challenge?",
        description:
          "How might we create a unified platform that seamlessly integrates project management, asset libraries, and real-time collaboration without overwhelming users with complexity or requiring them to change their existing workflows drastically?",
      },
      research: {
        methods: [
          "Team interviews (15 design teams)",
          "Workflow analysis",
          "Tool audit",
          "Competitive analysis",
          "Beta testing with 50+ users",
        ],
        insights: [
          "Teams use average of 7 different tools daily",
          "Asset discovery takes 30% of work time",
          "Version conflicts cause project delays",
          "Real-time collaboration is essential",
          "85% of users prefer visual organization over lists",
          "Mobile access is critical for reviewing work on-the-go",
        ],
        quotes: [
          {
            text: "I spend more time looking for files than actually designing",
            author: "Senior Designer, Tech Company",
          },
          {
            text: "We need everything in one place. Switching between tools kills our momentum",
            author: "Creative Director, Agency",
          },
        ],
      },
      personas: [
        {
          name: "Alex Chen",
          age: 29,
          role: "Creative Director",
          bio: "Oversees 3 design teams working on multiple projects simultaneously",
          goal: "Oversee multiple projects and ensure brand consistency across all deliverables",
          pain: "Difficult to track project status across teams and maintain design quality",
          needs: [
            "Dashboard overview of all projects",
            "Quick approval workflow",
            "Brand asset library",
          ],
          photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=400",
        },
        {
          name: "Jamie Rodriguez",
          age: 25,
          role: "Junior Designer",
          bio: "Recently joined the team and learning project workflows",
          goal: "Access brand assets quickly and collaborate efficiently with senior designers",
          pain: "Overwhelmed by scattered tools and resources, unclear where to find things",
          needs: [
            "Clear onboarding",
            "Easy asset search",
            "Real-time feedback",
          ],
          photo:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NzkwOTA2M3ww&ixlib=rb-4.1.0&q=80&w=400",
        },
        {
          name: "Sam Park",
          age: 32,
          role: "Product Designer",
          bio: "Works remotely and collaborates with distributed teams",
          goal: "Seamlessly collaborate with team members across different time zones",
          pain: "Version conflicts and lack of context when reviewing asynchronous feedback",
          needs: [
            "Version history",
            "Comment threads",
            "Async collaboration tools",
          ],
          photo:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=400",
        },
      ],
      designProcess: [
        {
          phase: "Research",
          description:
            "Conducted 15 team interviews and workflow analysis to understand pain points",
          duration: "2 weeks",
        },
        {
          phase: "Ideation",
          description:
            "Created multiple concepts and tested information architecture with card sorting",
          duration: "3 weeks",
        },
        {
          phase: "Wireframing",
          description:
            "Developed low-fidelity wireframes and iterated based on team feedback",
          duration: "2 weeks",
        },
        {
          phase: "Prototyping",
          description:
            "Built high-fidelity prototypes and conducted usability testing",
          duration: "4 weeks",
        },
        {
          phase: "Testing",
          description:
            "Beta testing with 50+ users and iterative improvements",
          duration: "3 weeks",
        },
        {
          phase: "Launch",
          description:
            "Rolled out to teams with comprehensive onboarding materials",
          duration: "2 weeks",
        },
      ],
      designSystem: {
        colors: [
          "#0A7CFF",
          "#FF6B35",
          "#FFD23F",
          "#00D9B5",
          "#6366F1",
        ],
        colorNames: [
          "Primary Blue",
          "Accent Orange",
          "Warning Yellow",
          "Success Green",
          "Purple",
        ],
        typography: {
          heading: "Inter Bold",
          body: "Inter Regular",
          sizes: [
            "12px",
            "14px",
            "16px",
            "18px",
            "24px",
            "32px",
            "48px",
          ],
        },
        principles: [
          "Collaboration",
          "Efficiency",
          "Organization",
          "Flexibility",
        ],
        components: [
          "Button",
          "Card",
          "Input",
          "Modal",
          "Sidebar",
          "Navigation",
          "Asset Grid",
          "Comment Thread",
        ],
      },
      solution:
        "We built an all-in-one platform that integrates project management, asset libraries, and real-time collaboration. The interface prioritizes clarity and quick access to frequently used features, with a visual-first approach that lets teams see their work at a glance.",
      features: [
        {
          title: "Unified Workspace",
          description:
            "All tools and assets in one organized interface with customizable layouts",
          icon: "🏠",
        },
        {
          title: "Smart Search",
          description:
            "Find any asset in seconds with AI-powered search and filters",
          icon: "🔍",
        },
        {
          title: "Live Collaboration",
          description:
            "Real-time editing and commenting for seamless teamwork",
          icon: "💬",
        },
        {
          title: "Version History",
          description:
            "Automatic version tracking with easy rollback and comparison",
          icon: "🕐",
        },
        {
          title: "Asset Library",
          description:
            "Centralized brand assets with tags, collections, and permissions",
          icon: "📚",
        },
        {
          title: "Mobile Access",
          description:
            "Review and approve work from anywhere with mobile app",
          icon: "📱",
        },
      ],
      wireframes: {
        description:
          "Early wireframes focused on information architecture and core workflows",
        images: [
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
          "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        ],
      },
      finalDesigns: {
        description:
          "High-fidelity screens showing the complete user experience",
        screens: [
          {
            title: "Dashboard",
            description:
              "Overview of all active projects with quick actions",
            image:
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
          },
          {
            title: "Asset Library",
            description:
              "Visual grid of design assets with search and filters",
            image:
              "https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBhc3NldHN8ZW58MHx8fHwxNzY3OTA5MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
          },
          {
            title: "Collaboration View",
            description:
              "Real-time commenting and feedback on designs",
            image:
              "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3Njc5MDkwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
          },
        ],
      },
      impact: [
        "30% reduction in project delivery time",
        "500+ teams onboarded in first 6 months",
        "85% user retention rate",
        "92% would recommend to other teams",
        "50% decrease in tool switching",
        "4.9/5 average user satisfaction score",
      ],
      testimonials: [
        {
          text: "This platform transformed how our team works. Everything we need is finally in one place.",
          author: "Sarah Johnson, Design Lead at TechCorp",
        },
        {
          text: "The collaboration features alone saved us hours every week. Game changer.",
          author: "Marcus Liu, Creative Director",
        },
      ],
      image:
        "https://images.unsplash.com/photo-1738676524296-364cf18900a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHN0dWRpb3xlbnwxfHx8fDE3Njc4NjQ0NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      researchImage:
        "https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      wireframeImage:
        "https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      designSystemImage:
        "https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    3: {
      title: "Analytics Dashboard",
      category: "Enterprise Software",
      year: "2023",
      duration: "5 months",
      role: "Senior UX Designer",
      team: "2 Designers, 4 Engineers, Product Manager",
      overview:
        "An enterprise-grade analytics platform that transforms complex data into actionable insights through clear visualization and intelligent reporting.",
      problem:
        "Business users struggled to extract meaningful insights from raw data. The existing dashboard was cluttered and required extensive training to use effectively.",
      goals: [
        "Simplify complex data visualization",
        "Reduce training time",
        "Enable self-service analytics",
        "Improve decision-making speed",
      ],
      research: {
        methods: [
          "Stakeholder interviews",
          "Usage analytics",
          "Competitor analysis",
          "A/B testing",
        ],
        insights: [
          "Users need custom dashboards for different roles",
          "Training takes 2+ weeks for current system",
          "Most features go unused due to complexity",
          "Export functionality is critical for reporting",
        ],
      },
      personas: [
        {
          name: "David, 42",
          role: "Business Analyst",
          goal: "Create comprehensive reports for executive team",
          pain: "Current tool requires IT support for custom reports",
        },
        {
          name: "Lisa, 36",
          role: "Marketing Manager",
          goal: "Track campaign performance in real-time",
          pain: "Too many metrics, unclear which matter most",
        },
      ],
      designSystem: {
        colors: [
          "#0F172A",
          "#1E293B",
          "#3B82F6",
          "#06B6D4",
          "#10B981",
        ],
        principles: [
          "Clarity",
          "Customization",
          "Intelligence",
          "Speed",
        ],
      },
      solution:
        "We redesigned the dashboard with a focus on clarity and customization. Users can now create personalized views, set up automated alerts, and export reports with just a few clicks.",
      features: [
        {
          title: "Custom Dashboards",
          description:
            "Drag-and-drop widgets to create personalized views",
        },
        {
          title: "Smart Alerts",
          description:
            "Automated notifications when metrics hit thresholds",
        },
        {
          title: "One-Click Export",
          description:
            "Generate reports in multiple formats instantly",
        },
        {
          title: "Predictive Analytics",
          description:
            "AI-powered forecasting for better planning",
        },
      ],
      impact: [
        "70% reduction in training time",
        "90% user satisfaction score",
        "Featured in industry publications",
        "2x increase in daily active users",
      ],
      image:
        "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2Nzg1NTI4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      researchImage:
        "https://images.unsplash.com/photo-1630852722702-3e2ec1eaa751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcGVyc29uYSUyMHJlc2VhcmNofGVufDF8fHx8MTc2Nzg2MjY4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      wireframeImage:
        "https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzY3OTA2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      designSystemImage:
        "https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3ODc2NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    4: {
      title: "Clinician-Guided Ultrasound Dashboard",
      category: "UX Research",
      year: "2024",
      role: "UX/UI Designer",
      platforms: "Web dashboard (clinician) and mobile app (patient)",
      overview:
        "This project focused on creating a clinician dashboard for reviewing ultrasound scans and managing live remote ultrasound sessions. The system includes a structured waiting room and queue, enabling clinicians to see which patients are in line, preparing, or ready to begin. A complementary patient mobile experience supports queue visibility, scan preparation, and live session participation.",
      problem:
        "The existing dashboard was cluttered and difficult to understand. Key actions such as \"Create Key\" and access to the waiting room were hidden, icons were unclear, and patient status in the queue was confusing. Too much information appeared at once, increasing cognitive load during live sessions.",
      goals: [
        "Simplify the interface and reduce visual overload",
        "Make primary actions easy to find",
        "Clearly communicate patient status and queue flow",
        "Support fast, focused clinical workflows",
        "Use a limited color palette to highlight important information",
      ],
      clinicianSolutions: [
        "Clean, hierarchy-driven layout with reduced clutter",
        "Waiting room integrated directly into the main dashboard",
        "Clear distinction between patients \"In Line\" and \"In Waiting Room\"",
        "Primary actions surfaced and easy to access",
        "Pre-session preview screen with active camera and patient details before joining a call",
      ],
      patientSolutions: [
        "Queue screen showing the patient's exact position in line",
        "Clear instructions on how to prepare for the session while waiting",
        "Push notifications when the patient needs to prepare and how long remains until the session",
        "Pre-session preview screen with connection status to the ultrasound device",
        "Clear visual indicator showing whether the device is connected or not",
        "\"Join Session\" action enabled only when the device is connected",
        "Live session screen for the ultrasound call with the clinician",
      ],
      outcome:
        "The redesign reduced confusion, improved session readiness, and created a smoother, more reliable experience for both clinicians and patients. Clinicians can manage sessions more efficiently, while patients feel guided and confident throughout the process.",
      image: clinicianDashboardMain,
      clinicianDashboardMain: clinicianDashboardMain,
      waitingRoomImage: waitingRoomImage,
      preSessionImage: preSessionImage,
      inSessionUltrasound: inSessionUltrasound,
      patientSessionView: patientSessionView,
      patientNotifications: patientNotifications,
      patientQueueView: patientQueueView,
      patientPreSessionDisconnected: patientPreSessionDisconnected,
      patientPreSessionConnected: patientPreSessionConnected,
      patientWaitingScreen: patientWaitingScreen,
    },
  };

  const project = projectData[projectId];

  // Special rendering for Occupational Therapy App for Children (project 2)
  if (projectId === 2) {
    return (
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 hover:-translate-x-1 transition-all duration-300 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </nav>

        {/* Content */}
        <section className="pt-20 pb-20 px-6">
          <div className="max-w-6xl mx-auto space-y-24">
            {/* FoloApp Case Study Image 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={foloApp1}
                  alt="FoloApp Occupational Therapy App 1"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* FoloApp Case Study Image 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={foloApp2}
                  alt="FoloApp Occupational Therapy App 2"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* FoloApp Case Study Image 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={foloApp3}
                  alt="FoloApp Occupational Therapy App 3"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* FoloApp Case Study Image 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={foloApp4}
                  alt="FoloApp Occupational Therapy App 4"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* FoloApp Case Study Image 5 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={foloApp5}
                  alt="FoloApp Occupational Therapy App 5"
                  className="w-full"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Thank You & View More */}
        <section className="py-20 px-6 bg-neutral-900">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center py-12"
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Thank You For Watching
              </h2>
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-neutral-900 rounded-full hover:bg-neutral-200 transition-colors text-lg"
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

  // Special rendering for Home Ultrasound App Redesign (project 3) - Website Design
  if (projectId === 3) {
    return (
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 hover:-translate-x-1 transition-all duration-300 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </nav>

        {/* Content */}
        <section className="pt-20 pb-20 px-6">
          <div className="max-w-6xl mx-auto space-y-24">
            {/* Website Design Image 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={webDesign1}
                  alt="Home Ultrasound App Website Design 1"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Website Design Image 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={webDesign2}
                  alt="Home Ultrasound App Website Design 2"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Website Design Image 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={webDesign3}
                  alt="Home Ultrasound App Website Design 3"
                  className="w-full"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Thank You & View More */}
        <section className="py-20 px-6 bg-neutral-900">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center py-12"
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Thank You For Watching
              </h2>
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-neutral-900 rounded-full hover:bg-neutral-200 transition-colors text-lg"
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

  // Special rendering for Home Ultrasound App (project 1)
  if (projectId === 1) {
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
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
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
          <div className="max-w-6xl mx-auto space-y-32">
            {/* About Pulsenmore */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto"
            >
              <div className="text-left">
                <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                  About Pulsenmore
                </h2>
                <p className="text-lg text-neutral-600 leading-relaxed whitespace-pre-line">
                  {project.about}
                </p>
              </div>
              <div className="flex justify-center">
                <img
                  src={aboutImage}
                  alt="Pulsenmore device"
                  className="w-full max-w-md"
                />
              </div>
            </motion.div>

            {/* My Goal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl p-12"
              style={{ backgroundColor: "#E8F3F9" }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                My Goal
              </h2>
              <p className="text-xl text-neutral-700 leading-relaxed text-center max-w-3xl mx-auto">
                {project.myGoal}
              </p>
            </motion.div>

            {/* Design Process */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-12 text-center">
                Design Process
              </h2>
              <div className="relative">
                {/* Process Timeline */}
                <div className="design-process-grid relative">
                  {project.designProcess.map(
                    (step: any, index: number) => (
                      <div
                        key={index}
                        className="relative"
                        style={{ zIndex: 1 }}
                      >
                        <div className="flex flex-col items-center text-center">
                          {/* Icon */}
                          <div className="flex items-center justify-center mb-4">
                            {index === 0 && (
                              <img
                                src={icon1}
                                alt=""
                                className="w-28 h-28"
                              />
                            )}
                            {index === 1 && (
                              <img
                                src={icon2}
                                alt=""
                                className="w-28 h-28"
                              />
                            )}
                            {index === 2 && (
                              <img
                                src={icon3}
                                alt=""
                                className="w-28 h-28"
                              />
                            )}
                            {index === 3 && (
                              <img
                                src={icon4}
                                alt=""
                                className="w-28 h-28"
                              />
                            )}
                            {index === 4 && (
                              <img
                                src={icon5}
                                alt=""
                                className="w-28 h-28"
                              />
                            )}
                          </div>
                          {/* Phase Name */}
                          <h3 className="font-bold text-neutral-900 text-lg mb-3">
                            {step.phase}
                          </h3>
                          {/* Activities */}
                          <div className="space-y-1">
                            {step.activities.map(
                              (activity: string, i: number) => (
                                <p
                                  key={i}
                                  className="text-sm text-neutral-600"
                                >
                                  {activity}
                                </p>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </motion.div>

            {/* Problems & Solutions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-12 text-center">
                Problems & Solutions
              </h2>

              <div className="space-y-8">
                {project.problems.map(
                  (problem: any, index: number) => (
                    <div
                      key={index}
                      className="grid md:grid-cols-2 gap-8 items-start"
                    >
                      {/* Problem */}
                      <div className="rounded-2xl p-8 border-l-4 border-[#FF4B4B] bg-neutral-100">
                        <div className="flex items-start gap-3 mb-3">
                          <div
                            className="w-8 h-8 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                            style={{
                              backgroundColor: "#FF4B4B",
                            }}
                          >
                            {index + 1}
                          </div>
                          <h3 className="font-bold text-neutral-900 text-xl pt-1">
                            Problem: {problem.title}
                          </h3>
                        </div>
                        <p className="text-neutral-700 leading-relaxed ml-11">
                          {problem.description}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="rounded-2xl p-8 border-l-4 border-[#FF4B4B] bg-neutral-100">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex-shrink-0 pt-1">
                            {getIconComponent(
                              project.solutions[index].icon,
                            )}
                          </div>
                          <h3 className="font-bold text-neutral-900 text-xl">
                            Solution:{" "}
                            {project.solutions[index].title}
                          </h3>
                        </div>
                        <p className="text-neutral-700 leading-relaxed ml-11">
                          {project.solutions[index].description}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </motion.div>

            {/* User Flow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                User Flow
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
                I added a user flow to my case study to clearly
                illustrate the user journey and highlight key
                interactions within the app.
              </p>
              <div className="rounded-3xl overflow-hidden">
                <img
                  src={project.userFlowImage}
                  alt="User Flow Diagram"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* App Style Guide */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                App Style Guide
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
                I created a style guide to ensure consistency in
                the app's design, making it more cohesive and
                visually engaging for users.
              </p>
              <div className="rounded-3xl overflow-hidden">
                <img
                  src={project.styleGuideImage}
                  alt="App Style Guide"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Device Setup Flow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                Device Setup Flow
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
                The device setup process is critical for users
                to configure their app settings and connect
                their iPhone to the device. To enhance the user
                experience, I incorporated clear, step-by-step
                explanations on each page and added visuals to
                improve usability and guide users through the
                process effortlessly.
              </p>
              <div className="rounded-3xl overflow-hidden">
                <img
                  src={project.setupFlowImage}
                  alt="Device Setup Flow"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Redesigned Screens */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                Redesigned Screens
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed text-center max-w-3xl mx-auto">
                A comparison showing the transformation from the
                original design to the improved version,
                addressing key usability issues and enhancing
                the overall user experience.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-6">
                <h3 className="text-2xl font-semibold text-neutral-900 text-center">
                  Before
                </h3>
                <h3 className="text-2xl font-semibold text-neutral-900 text-center">
                  After
                </h3>
              </div>
              <div className="rounded-3xl overflow-hidden">
                <img
                  src={beforeAfterImage}
                  alt="Before and After Redesigned Screens"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Scanning Page */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                Scanning Page
              </h2>
              <p className="text-lg text-neutral-600 mb-12 leading-relaxed text-center max-w-3xl mx-auto">
                The scanning interface consolidates all key
                features in one area, providing real-time
                guidance and feedback to ensure optimal scanning
                results.
              </p>
              <div className="rounded-3xl overflow-hidden max-w-3xl mx-auto">
                <img
                  src={scanningPageImage}
                  alt="Scanning Page Features"
                  className="w-full"
                />
              </div>
            </motion.div>

            {/* Scanning Process */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                Scanning Process
              </h2>
              <p className="text-lg text-neutral-600 mb-12 leading-relaxed text-center max-w-3xl mx-auto">
                I improved the scanning process by refining the
                visual design for a smoother, modern look and
                enlarging the scanning tutorial for better
                visibility. I Combined all key features like the
                tutorial, time, pause button and steps into one
                area, ensuring users had all necessary
                information in one place. This made the process
                more intuitive and efficient.
              </p>

              {/* Before */}
              <div className="mb-12">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-6 text-center">
                  Before
                </h3>
                <div className="rounded-3xl overflow-hidden">
                  <img
                    src={scanningProcessBefore}
                    alt="Scanning Process Before"
                    className="w-full"
                  />
                </div>
              </div>

              {/* After */}
              <div>
                <h3 className="text-2xl font-semibold text-neutral-900 mb-6 text-center">
                  After
                </h3>
                <div className="rounded-3xl overflow-hidden">
                  <img
                    src={scanningProcessAfter}
                    alt="Scanning Process After"
                    className="w-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Future Design Concept */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-6">
                <img
                  src={doctorCharacter}
                  alt="Doctor Character"
                  className="w-48 h-auto"
                />
              </div>
              
              <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
                Future Design Concept
              </h2>
              
              <p className="text-lg text-neutral-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
                In our redesigned app, I've integrated an
                animated character to guide users through
                the process. This friendly figure, like a
                doctor, offers step-by-step instructions and
                support to boost user confidence and
                engagement. Users can select their preferred
                character, personalizing their experience
                with our self-scan ultrasound devices.
              </p>
              
              <div className="flex items-center justify-center gap-6 max-w-6xl mx-auto">
                <div className="flex-1 rounded-2xl overflow-hidden">
                  <img
                    src={futureScreen1}
                    alt="Future Design Concept - Welcome Screen"
                    className="w-full"
                  />
                </div>
                
                <div className="flex-1 rounded-2xl overflow-hidden">
                  <img
                    src={futureScreen2}
                    alt="Future Design Concept - Home Screen"
                    className="w-full"
                  />
                </div>
                
                <div className="flex-1 rounded-2xl overflow-hidden">
                  <img
                    src={futureScreen3}
                    alt="Future Design Concept - Error Screen"
                    className="w-full"
                  />
                </div>
                
                <div className="flex-1 rounded-2xl overflow-hidden">
                  <img
                    src={lockScreen}
                    alt="Future Design Concept - Lock Screen"
                    className="w-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Thank You */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center py-12"
            >
              <h2 className="text-5xl font-bold text-neutral-900 mb-6">
                Thank You For Watching
              </h2>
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

  // Special rendering for Clinician Review Dashboard (project 4) - UX Research
  if (projectId === 4) {
    return <ClinicianDashboardCaseStudy onBack={onBack} project={project} />;
  }

  // Default rendering for other projects
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 hover:-translate-x-1 transition-all duration-300 cursor-pointer"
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
            <p className="text-neutral-600 mb-4">
              {project.category}
            </p>
            <h1 className="text-6xl font-bold text-neutral-900 mb-6">
              {project.title}
            </h1>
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
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Overview
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {project.overview}
            </p>
          </motion.div>

          {/* Challenge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              The Challenge
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {project.problem}
            </p>
          </motion.div>

          {/* Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Goals
            </h2>
            <ul className="list-disc list-inside text-lg text-neutral-600 leading-relaxed">
              {project.goals.map(
                (goal: string, index: number) => (
                  <li key={index}>{goal}</li>
                ),
              )}
            </ul>
          </motion.div>

          {/* Research */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Research
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5" />
                <p className="text-lg text-neutral-600">
                  Methods: {project.research.methods.join(", ")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5" />
                <p className="text-lg text-neutral-600">
                  Insights:
                </p>
              </div>
              <ul className="list-disc list-inside text-lg text-neutral-600 leading-relaxed ml-8">
                {project.research.insights.map(
                  (insight: string, index: number) => (
                    <li key={index}>{insight}</li>
                  ),
                )}
              </ul>
            </div>
          </motion.div>

          {/* Personas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Personas
            </h2>
            <div className="space-y-4">
              {project.personas.map(
                (persona: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <Users className="w-5 h-5" />
                    <p className="text-lg text-neutral-600">
                      <strong>
                        {persona.name}, {persona.role}
                      </strong>
                      : {persona.goal} - Pain: {persona.pain}
                    </p>
                  </div>
                ),
              )}
            </div>
          </motion.div>

          {/* Design System */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Design System
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Palette className="w-5 h-5" />
                <p className="text-lg text-neutral-600">
                  Colors:{" "}
                  {project.designSystem.colors.join(", ")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Layout className="w-5 h-5" />
                <p className="text-lg text-neutral-600">
                  Principles:{" "}
                  {project.designSystem.principles.join(", ")}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              The Solution
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {project.solution}
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Features
            </h2>
            <div className="space-y-4">
              {project.features.map(
                (feature: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-neutral-900 rounded-full mt-2" />
                    <p className="text-lg text-neutral-600">
                      <strong>{feature.title}</strong>:{" "}
                      {feature.description}
                    </p>
                  </div>
                ),
              )}
            </div>
          </motion.div>

          {/* Impact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-50 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">
              Impact
            </h2>
            <div className="space-y-4">
              {project.impact.map(
                (item: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-neutral-900 rounded-full mt-2" />
                    <p className="text-lg text-neutral-600">
                      {item}
                    </p>
                  </div>
                ),
              )}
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