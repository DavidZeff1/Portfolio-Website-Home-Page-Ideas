export interface DesignProcessStep {
  phase: string;
  activities: string[];
}

export interface ProblemItem {
  title: string;
  description: string;
}

export interface SolutionItem {
  title: string;
  description: string;
  icon: string;
}

export interface HomeUltrasoundData {
  title: string;
  category: string;
  year: string;
  duration: string;
  role: string;
  team: string;
  about: string;
  myGoal: string;
  designProcess: DesignProcessStep[];
  problems: ProblemItem[];
  solutions: SolutionItem[];
}

export const homeUltrasoundData: HomeUltrasoundData = {
  title: 'Home Ultrasound App',
  category: 'Mobile App Design · Medtech B2B2C',
  year: '2024',
  duration: '6 months',
  role: 'Main UX/UI Designer',
  team: 'UX/UI Designer, Product Manager, Engineers, Clinical Team',
  about:
    "Pulsenmore develops a self-scan home ultrasound device for remote clinical diagnosis during pregnancy. The handheld ultrasound cradle connects to a patient's smartphone, guiding them through an easy self-scan process. The scans detect three key indicators: pulse, amniotic fluid, and fetal movements. These scans are sent to a medical center where clinicians analyze the data. The user receives a response within a few hours through their healthcare provider, enabling online consultations with clinicians.\n\nThis device is designed to provide a seamless experience for patients and healthcare providers, facilitating remote monitoring and timely medical feedback during pregnancy.",
  myGoal:
    'As the main UX/UI Designer at Pulsenmore, my primary goal was to create a more user-friendly application that meets the needs of our users. I aimed to design an interface that is intuitive, visually appealing, and highly functional, ensuring users could effortlessly navigate the app and complete their scanning process without any issues.',
  designProcess: [
    { phase: 'Insight Gathering', activities: ['User Research', 'User Interview'] },
    { phase: 'Define', activities: ['User Persona', 'User Journey Map'] },
    { phase: 'Conceptualize', activities: ['Brainstorming', 'User Flow'] },
    { phase: 'Design', activities: ['Wireframes', 'Visual Design', 'Prototype'] },
    { phase: 'Test', activities: ['Check Usability', 'Survey', 'Insight Improvements'] },
  ],
  problems: [
    {
      title: 'Complex Connection Process',
      description:
        'Users found it very difficult to connect the app to the ultrasound device due to a long and complicated process.',
    },
    {
      title: 'Frequent Scan Failures',
      description:
        'Performing a scan often failed for various reasons, such as low battery on the phone or device, lack of connection between the phone and device, and insufficient phone storage space.',
    },
    {
      title: 'Inconsistent Design',
      description:
        "The app's inconsistent design made it less engaging and less enjoyable to use.",
    },
    {
      title: 'Unclear Home Page',
      description:
        'The home page was confusing, with icons that were not easily understood, making it essential for users to understand their purpose.',
    },
    {
      title: 'Lack of Support',
      description:
        'When users were unsure of what to do, there were no answers or guidance available within the app.',
    },
  ],
  solutions: [
    {
      title: 'Simplified Setup',
      description:
        'I created a clear setup process with visuals, including GIFs and video tutorials, to make it simple and clear.',
      icon: 'Target',
    },
    {
      title: 'Issue Notifications',
      description:
        'I devised a system to inform users if their phone meets all the requirements for the app to work, simplifying and presenting the issues in a friendlier way.',
      icon: 'Bell',
    },
    {
      title: 'Consistent Design',
      description:
        'I developed a style guide to ensure a consistent, modern, and engaging design throughout the app.',
      icon: 'Paintbrush',
    },
    {
      title: 'Clear Home Page',
      description:
        'I redesigned the home page to include clear, understandable icons and ensured critical information was easily accessible.',
      icon: 'Home',
    },
    {
      title: 'In-App Support Center',
      description:
        'I added a support center within the app to provide users with answers and guidance whenever they encountered issues.',
      icon: 'MessageCircle',
    },
  ],
};
