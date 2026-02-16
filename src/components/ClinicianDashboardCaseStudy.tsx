import { motion } from "motion/react";
import { ArrowLeft, Check, X, Bell } from "lucide-react";
import dashboardBefore from "figma:asset/409297573a1d5becb1efae431daffaa008437763.png";

interface ClinicianDashboardCaseStudyProps {
  onBack: () => void;
  project: {
    platforms: string;
    role: string;
    overview: string;
    problem: string;
    goals: string[];
    clinicianSolutions: string[];
    patientSolutions: string[];
    outcome: string;
    clinicianDashboardMain: string;
    waitingRoomImage: string;
    preSessionImage: string;
    inSessionUltrasound: string;
    patientSessionView: string;
    patientQueueView: string;
    patientNotifications: string;
    patientPreSessionDisconnected: string;
    patientPreSessionConnected: string;
    patientWaitingScreen: string;
  };
}

export function ClinicianDashboardCaseStudy({
  onBack,
  project,
}: ClinicianDashboardCaseStudyProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-neutral-600 hover:text-[#4C94AE] hover:-translate-x-1 transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-[#4C94AE]/5 to-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-[#4C94AE]/10 rounded-full border border-[#4C94AE]/20 mb-6">
                <p className="text-lg font-semibold text-[#4C94AE]">UX Research</p>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-8">
                Clinician-Guided<br />
                <span className="text-[#4C94AE]">Ultrasound Dashboard</span>
              </h1>
              
              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div>
                  <p className="text-lg tracking-[0] text-neutral-500 mb-2">Platforms</p>
                  <p className="text-lg text-neutral-900">{project.platforms}</p>
                </div>
                <div>
                  <p className="text-lg tracking-[0] text-neutral-500 mb-2">Role</p>
                  <p className="text-lg text-neutral-900">{project.role}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="max-w-4xl">
                <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-4">Overview</h2>
                <p className="text-xl leading-[1.6] text-neutral-800">
                  {project.overview}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Primary Users */}
        <section className="py-20 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-8">Primary Users</h2>
              <div className="max-w-4xl space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#4C94AE] mt-3"></div>
                  <p className="text-lg leading-[1.6] text-neutral-800">
                    Clinicians conducting and managing remote ultrasound sessions
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#4C94AE] mt-3"></div>
                  <p className="text-lg leading-[1.6] text-neutral-800">
                    Pregnant patients performing guided ultrasound scans at home
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Role & Responsibilities */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-8">Role & Responsibilities</h2>
              <div className="max-w-4xl">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                    <span className="text-lg leading-[1.6] text-neutral-800">Led UX/UI design for clinician dashboard and patient app</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                    <span className="text-lg leading-[1.6] text-neutral-800">Defined user flows and interaction logic</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                    <span className="text-lg leading-[1.6] text-neutral-800">Designed core screens and states</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                    <span className="text-lg leading-[1.6] text-neutral-800">Collaborated with product and engineering</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Problem */}
        <section className="py-20 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-6">Problem</h2>
              <div className="max-w-4xl">
                <p className="text-lg leading-[1.6] text-neutral-800">
                  {project.problem}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Goals */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-8">Goals</h2>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
                {project.goals.map((goal: string, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4C94AE] flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <p className="text-lg leading-[1.6] text-neutral-800">{goal}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Current State - Before */}
        <section className="py-20 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-6">Current State</h2>
              <p className="text-lg leading-[1.6] text-neutral-800 mb-12 max-w-4xl">
                The existing dashboard lacked clear organization and intuitive workflows for managing patient sessions.
              </p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
                  <img
                    src={dashboardBefore}
                    alt="Dashboard Before Redesign"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Solution - Clinician Dashboard */}
        <section className="py-20 px-6 bg-[#4C94AE]/5">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-sm uppercase tracking-wide text-[#4C94AE] font-semibold mb-2">Solution</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">Clinician Dashboard</h3>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="max-w-4xl mb-12">
                <ul className="space-y-4">
                  {project.clinicianSolutions.map((solution: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                      <span className="text-lg leading-[1.6] text-neutral-800">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Main Dashboard Image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
                  <img
                    src={project.clinicianDashboardMain}
                    alt="Clinician Dashboard Main Interface"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Waiting Room */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Waiting Room & Queue</h3>
              
              {/* Action Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-6 bg-gradient-to-br from-[#4C94AE]/10 to-white rounded-xl border border-[#4C94AE]/20 hover:shadow-xl hover:border-[#4C94AE]/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-[#4C94AE] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Check className="w-6 h-6 text-white" strokeWidth={3} />
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Accept</h4>
                  <p className="text-neutral-600">Start the ultrasound session with the patient right away</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="p-6 bg-gradient-to-br from-[#4C94AE]/10 to-white rounded-xl border border-[#4C94AE]/20 hover:shadow-xl hover:border-[#4C94AE]/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-[#4C94AE] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <X className="w-6 h-6 text-white" strokeWidth={3} />
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Decline</h4>
                  <p className="text-neutral-600">Move to the next patient in the queue</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="p-6 bg-gradient-to-br from-[#4C94AE]/10 to-white rounded-xl border border-[#4C94AE]/20 hover:shadow-xl hover:border-[#4C94AE]/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-[#4C94AE] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Notify patient to get ready</h4>
                  <p className="text-neutral-600">Send a notification to prepare for the upcoming session</p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
                  <img
                    src={project.waitingRoomImage}
                    alt="Waiting Room Queue Interface"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Pre-Session Preview */}
        <section className="py-20 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Pre-Session Preview</h3>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
                  <img
                    src={project.preSessionImage}
                    alt="Pre-Session Preview Interface"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* In-Session Ultrasound */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Live Session Interface</h3>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
                  <img
                    src={project.inSessionUltrasound}
                    alt="In-Session Ultrasound Interface"
                    className="w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Solution - Patient App */}
        <section className="py-20 px-6 bg-[#4C94AE]/5">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-sm uppercase tracking-wide text-[#4C94AE] font-semibold mb-2">Solution</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">Patient App</h3>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="max-w-4xl">
                <ul className="space-y-4">
                  {project.patientSolutions.map((solution: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#4C94AE] mt-2.5"></div>
                      <span className="text-lg leading-[1.6] text-neutral-800">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Push Notifications & Queue Preparation - Side by Side */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Push Notifications - Left */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Push Notifications</h3>
                
                <div className="flex justify-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                    <img
                      src={project.patientNotifications}
                      alt="Patient Push Notifications"
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Queue & Preparation - Right */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Queue & Preparation</h3>
                
                <div className="flex justify-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                    <img
                      src={project.patientQueueView}
                      alt="Patient Queue View"
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Device Connection States */}
        <section className="py-20 px-6 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Device Connection Status</h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-center">
                    <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                      <img
                        src={project.patientPreSessionDisconnected}
                        alt="Device Not Connected"
                        className="w-full"
                      />
                    </div>
                  </div>
                  <p className="text-center text-neutral-600 mt-4">Device Not Connected</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex justify-center">
                    <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                      <img
                        src={project.patientPreSessionConnected}
                        alt="Device Connected"
                        className="w-full"
                      />
                    </div>
                  </div>
                  <p className="text-center text-neutral-600 mt-4">Device Connected - Ready to Join</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Waiting for Session & Patient Live Session - Side by Side */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Waiting for Session - Left */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Waiting for Session</h3>
                
                <div className="flex justify-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                    <img
                      src={project.patientWaitingScreen}
                      alt="Patient Waiting for Session to Begin"
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Patient Live Session - Right */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12">Patient Live Session</h3>
                
                <div className="flex justify-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 bg-white w-72">
                    <img
                      src={project.patientSessionView}
                      alt="Patient Session View"
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Outcome */}
        <section className="py-20 px-6 pb-32 bg-[#4C94AE]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg tracking-[0] text-[#4C94AE] font-medium mb-6">Outcome</h2>
              <p className="text-xl leading-[1.5] text-white max-w-4xl">
                {project.outcome}
              </p>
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
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-neutral-900 rounded-full hover:bg-neutral-200 transition-colors text-lg cursor-pointer"
              >
                View More Projects
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}