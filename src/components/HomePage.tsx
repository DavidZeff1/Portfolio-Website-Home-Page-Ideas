import { motion } from 'motion/react';
import { ArrowDown, Mail, Linkedin, Phone } from 'lucide-react';
import portraitImage from 'figma:asset/f8428c00b6c5256d65ae90162606e1a97f9ef5d8.png';
import project1Image from 'figma:asset/6281430271122db4bb916af09831118abccb0787.png';
import project2Image from 'figma:asset/9136aaccbbbd628dfa43a310ee42406ba2cd5fa1.png';
import project3Image from 'figma:asset/05b37c8ff3e839304cd6124959aae1cc8e41566e.png';

interface HomePageProps {
  onProjectClick: (projectId: number) => void;
}

export function HomePage({ onProjectClick }: HomePageProps) {
  const projects = [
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
      title: 'Home Ultrasound App Redesign',
      category: 'Website Design',
      description: 'An enterprise analytics dashboard focused on clarity, usability, and actionable insights from complex medical data.',
      image: project3Image,
      tags: ['Enterprise', 'Data Viz', 'B2B'],
    },
    {
      id: 4,
      title: 'Clinician Review Dashboard',
      category: 'UX Research',
      description: 'A centralized dashboard for reviewing patient ultrasound scans and delivering clinical feedback.',
      image: 'https://images.unsplash.com/photo-1621743018966-29194999d736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2Nzc4NTA2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Research', 'UX', 'Redesign'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold text-neutral-900">sz</a>
          <div className="flex items-center gap-8">
            <a href="#work" className="text-neutral-600 hover:text-neutral-900 transition-colors">Work</a>
            <a href="#about" className="text-neutral-600 hover:text-neutral-900 transition-colors">About</a>
            <a href="#contact" className="px-6 py-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-neutral-600 mb-4">Hey there!</p>
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
                I'm Shkedia Luzzatto,<br />a UX\UI designer.
              </h1>
              <p className="text-xl text-neutral-600 mb-6">
                Senior UX/UI designer who enjoys solving complex product challenges and working closely with teams to build clear, usable experiences.
              </p>
              <div className="flex items-center gap-3 mb-8">
                <span className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium">
                  📍 Based in Tel Aviv
                </span>
                <span className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium">
                  ⭐ 4+ Years Experience
                </span>
              </div>
              <div className="flex items-center gap-6">
                <a 
                  href="#work"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors"
                >
                  View My Work
                  <ArrowDown className="w-5 h-5" />
                </a>
                <a 
                  href="/resume.pdf"
                  className="text-neutral-900 underline hover:text-neutral-600 transition-colors"
                >
                  Resume
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center md:justify-end"
            >
              <div className="w-full max-w-md">
                <img
                  src={portraitImage}
                  alt="Portrait"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">Selected Work</h2>
            <p className="text-xl text-neutral-600">A collection of recent projects</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => onProjectClick(project.id)}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-sm text-neutral-500 mb-2">{project.category}</p>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-3">{project.title}</h3>
                    <p className="text-neutral-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-neutral-900 mb-6">About Me</h2>
              <div className="space-y-4 text-lg text-neutral-600">
                <p>
                  I'm a senior UX/UI and product designer with experience designing complex digital products, including medtech systems. I've led end-to-end UX work, from early concepts and user flows to detailed UI and production handoff, working closely with product managers, engineers, and clinical stakeholders.
                </p>
                <p>
                  My focus is on creating clear, usable solutions for complex problems through strong UX foundations, thoughtful design decisions, and close collaboration with development teams
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {['UX Design', 'UI Design', 'Prototyping', 'User Research', 'Design Systems', 'Figma', 'Adobe Creative Suite', 'HTML/CSS'].map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">Experience</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-neutral-900">Senior Product Designer</p>
                    <p className="text-neutral-600">Tech Company · 2022 - Present</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Product Designer</p>
                    <p className="text-neutral-600">Design Studio · 2020 - 2022</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Junior Designer</p>
                    <p className="text-neutral-600">Startup · 2019 - 2020</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-neutral-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-5xl font-bold text-neutral-900 mb-12">Let's Connect</h2>

            <div className="flex items-center justify-center gap-8">
              <a
                href="mailto:hello@designer.com"
                className="flex flex-col items-center gap-3 p-6 hover:bg-neutral-200 rounded-2xl transition-colors group"
              >
                <div className="p-4 bg-white rounded-full group-hover:bg-neutral-50 transition-colors">
                  <Mail className="w-8 h-8 text-neutral-900" />
                </div>
                <span className="text-neutral-700 font-medium">Email</span>
              </a>
              
              <a
                href="tel:+1234567890"
                className="flex flex-col items-center gap-3 p-6 hover:bg-neutral-200 rounded-2xl transition-colors group"
              >
                <div className="p-4 bg-white rounded-full group-hover:bg-neutral-50 transition-colors">
                  <Phone className="w-8 h-8 text-neutral-900" />
                </div>
                <span className="text-neutral-700 font-medium">Phone</span>
              </a>
              
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-6 hover:bg-neutral-200 rounded-2xl transition-colors group"
              >
                <div className="p-4 bg-white rounded-full group-hover:bg-neutral-50 transition-colors">
                  <Linkedin className="w-8 h-8 text-neutral-900" />
                </div>
                <span className="text-neutral-700 font-medium">LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}