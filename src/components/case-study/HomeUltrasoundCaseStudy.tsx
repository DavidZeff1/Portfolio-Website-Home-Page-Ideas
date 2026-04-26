import { motion } from 'motion/react';
import {
  ArrowLeft,
  ExternalLink,
  Target,
  Bell,
  Paintbrush,
  Home,
  MessageCircle,
} from 'lucide-react';
import { homeUltrasoundData } from '../../data/case-studies/home-ultrasound';
import heroImage from '../../assets/case-studies/home-ultrasound/hero.png';
import aboutImage from '../../assets/case-studies/home-ultrasound/about.png';
import userFlowImage from '../../assets/case-studies/home-ultrasound/user-flow.png';
import styleGuideImage from '../../assets/case-studies/home-ultrasound/style-guide.png';
import setupFlowImage from '../../assets/case-studies/home-ultrasound/setup-flow.png';
import beforeAfterImage from '../../assets/case-studies/home-ultrasound/before-after.png';
import scanningPageImage from '../../assets/case-studies/home-ultrasound/scanning-page.png';
import scanningProcessBefore from '../../assets/case-studies/home-ultrasound/scanning-process-before.png';
import scanningProcessAfter from '../../assets/case-studies/home-ultrasound/scanning-process-after.png';
import futureScreen1 from '../../assets/case-studies/home-ultrasound/future-screen-1.png';
import futureScreen2 from '../../assets/case-studies/home-ultrasound/future-screen-2.png';
import futureScreen3 from '../../assets/case-studies/home-ultrasound/future-screen-3.png';
import doctorCharacter from '../../assets/case-studies/home-ultrasound/doctor-character.png';
import lockScreen from '../../assets/case-studies/home-ultrasound/lock-screen.png';
import icon1 from '../../assets/case-studies/home-ultrasound/process-icon-1.png';
import icon2 from '../../assets/case-studies/home-ultrasound/process-icon-2.png';
import icon3 from '../../assets/case-studies/home-ultrasound/process-icon-3.png';
import icon4 from '../../assets/case-studies/home-ultrasound/process-icon-4.png';
import icon5 from '../../assets/case-studies/home-ultrasound/process-icon-5.png';

const processIcons = [icon1, icon2, icon3, icon4, icon5];

const solutionIconMap: Record<string, typeof Target> = {
  Target,
  Bell,
  Paintbrush,
  Home,
  MessageCircle,
};

function SolutionIcon({ name }: { name: string }) {
  const IconComponent = solutionIconMap[name];
  if (!IconComponent) return null;
  return <IconComponent className="w-7 h-7" style={{ color: '#FF4B4B' }} />;
}

interface Props {
  onBack: () => void;
}

export function HomeUltrasoundCaseStudy({ onBack }: Props) {
  const data = homeUltrasoundData;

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
            <img src={heroImage} alt={data.title} className="w-full" />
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
                {data.about}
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
            style={{ backgroundColor: '#E8F3F9' }}
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6 text-center">
              My Goal
            </h2>
            <p className="text-xl text-neutral-700 leading-relaxed text-center max-w-3xl mx-auto">
              {data.myGoal}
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
                {data.designProcess.map((step, index) => (
                  <div key={index} className="relative" style={{ zIndex: 1 }}>
                    <div className="flex flex-col items-center text-center">
                      {/* Icon */}
                      <div className="flex items-center justify-center mb-4">
                        <img src={processIcons[index]} alt="" className="w-28 h-28" />
                      </div>
                      {/* Phase Name */}
                      <h3 className="font-bold text-neutral-900 text-lg mb-3">
                        {step.phase}
                      </h3>
                      {/* Activities */}
                      <div className="space-y-1">
                        {step.activities.map((activity, i) => (
                          <p key={i} className="text-sm text-neutral-600">
                            {activity}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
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
              {data.problems.map((problem, index) => (
                <div
                  key={index}
                  className="grid md:grid-cols-2 gap-8 items-start"
                >
                  {/* Problem */}
                  <div className="rounded-2xl p-8 border-l-4 border-[#FF4B4B] bg-neutral-100">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-8 h-8 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                        style={{ backgroundColor: '#FF4B4B' }}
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
                        <SolutionIcon name={data.solutions[index].icon} />
                      </div>
                      <h3 className="font-bold text-neutral-900 text-xl">
                        Solution: {data.solutions[index].title}
                      </h3>
                    </div>
                    <p className="text-neutral-700 leading-relaxed ml-11">
                      {data.solutions[index].description}
                    </p>
                  </div>
                </div>
              ))}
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
              I added a user flow to my case study to clearly illustrate the user journey and highlight key interactions within the app.
            </p>
            <div className="rounded-3xl overflow-hidden">
              <img src={userFlowImage} alt="User Flow Diagram" className="w-full" />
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
              I created a style guide to ensure consistency in the app's design, making it more cohesive and visually engaging for users.
            </p>
            <div className="rounded-3xl overflow-hidden">
              <img src={styleGuideImage} alt="App Style Guide" className="w-full" />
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
              The device setup process is critical for users to configure their app settings and connect their iPhone to the device. To enhance the user experience, I incorporated clear, step-by-step explanations on each page and added visuals to improve usability and guide users through the process effortlessly.
            </p>
            <div className="rounded-3xl overflow-hidden">
              <img src={setupFlowImage} alt="Device Setup Flow" className="w-full" />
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
              A comparison showing the transformation from the original design to the improved version, addressing key usability issues and enhancing the overall user experience.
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
              The scanning interface consolidates all key features in one area, providing real-time guidance and feedback to ensure optimal scanning results.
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
              I improved the scanning process by refining the visual design for a smoother, modern look and enlarging the scanning tutorial for better visibility. I Combined all key features like the tutorial, time, pause button and steps into one area, ensuring users had all necessary information in one place. This made the process more intuitive and efficient.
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
              In our redesigned app, I've integrated an animated character to guide users through the process. This friendly figure, like a doctor, offers step-by-step instructions and support to boost user confidence and engagement. Users can select their preferred character, personalizing their experience with our self-scan ultrasound devices.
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

          {/* View More */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center py-12"
          >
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
