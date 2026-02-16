import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Mail, Linkedin, Phone, Menu, X } from 'lucide-react';
import portraitImage from 'figma:asset/f8428c00b6c5256d65ae90162606e1a97f9ef5d8.png';
import project1Image from 'figma:asset/6281430271122db4bb916af09831118abccb0787.png';
import project2Image from 'figma:asset/9136aaccbbbd628dfa43a310ee42406ba2cd5fa1.png';
import project3Image from 'figma:asset/42924a1e8dd50cdfcef898f4fd41b46baedff53a.png';
import project4Image from 'figma:asset/404ce52d1814b53077b1233adbfe181e4fbca521.png';

interface HomePageProps {
  onProjectClick: (projectId: number) => void;
}

export function HomePage({ onProjectClick }: HomePageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="text-2xl font-semibold text-neutral-900" onClick={closeMenu}>SL</a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#work" className="font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Work</a>
            <a href="#about" className="font-medium text-neutral-600 hover:text-neutral-900 transition-colors">About</a>
            <a href="#contact" className="px-6 py-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-neutral-600 hover:text-neutral-900"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-200 bg-white overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                <a 
                  href="#work" 
                  className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                  onClick={closeMenu}
                >
                  Work
                </a>
                <a 
                  href="#about" 
                  className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                  onClick={closeMenu}
                >
                  About
                </a>
                <a 
                  href="#contact" 
                  className="font-medium text-lg text-neutral-600 hover:text-neutral-900 py-2"
                  onClick={closeMenu}
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
              <p className="font-medium text-neutral-600 mb-4 text-lg">Hey there!</p>
              <h1 className="text-3xl md:text-5xl font-extrabold text-neutral-900 mb-6 leading-[1.5]">
                I'm Shkedia Luzzatto,<br />a Product Designer.
              </h1>
              <p className="text-lg text-neutral-600 mb-6 leading-[1.6]">
                focused on solving complex product challenges by working closely with product and engineering teams to create clear, usable experiences.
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
                  href="/shkediazresume.pdf"
                  download="Shkedia_Luzzatto_Resume.pdf"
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
            <h2 className="text-4xl font-semibold text-neutral-900 mb-4">Selected Work</h2>
            <p className="text-lg text-neutral-600">A collection of recent projects</p>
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
                  <div className="p-6 md:p-8">
                    <p className="text-sm font-medium text-neutral-500 mb-2">{project.category}</p>
                    <h3 className="text-2xl font-semibold text-neutral-900 mb-3">{project.title}</h3>
                    <p className="text-lg text-neutral-600 mb-4 leading-[1.6]">{project.description}</p>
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
              <h2 className="text-4xl font-semibold text-neutral-900 mb-6">About Me</h2>
              <div className="space-y-4 text-lg text-neutral-600 leading-[1.6]">
                <p>
                  I'm a <span className="font-semibold">Product Designer (UX/UI)</span> with <span className="font-semibold">4 years of experience</span> designing <span className="font-semibold">complex digital products</span>, including medtech systems, across web and mobile platforms. I specialize in <span className="font-semibold">end-to-end UX</span>, from early concepts and user flows to polished UI design and developer-ready handoff, working closely with product managers, engineers, and clinical stakeholders.
                </p>
                <p>
                  My work focuses on <span className="font-semibold">turning complex problems into clear, usable experiences</span> through <span className="font-semibold">strong UX foundations</span>, thoughtful design decisions, and close collaboration with development teams.
                </p>
                <p>
                  Outside of work, I enjoy time with family and friends, being outdoors, and a good strategy game, especially Settlers of Catan.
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
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">Skills</h3>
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
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">Experience</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-neutral-900">Product Designer</p>
                    <p className="text-neutral-600">Pulsenmore · Feb 2022 - Jan 2026</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">UX/UI Designer</p>
                    <p className="text-neutral-600">Sapir Internship · 2020 - 2021</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">Languages</h3>
                <div className="space-y-2">
                  <p className="text-neutral-600">Hebrew · Native</p>
                  <p className="text-neutral-600">English · Native</p>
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
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-semibold text-neutral-900 mb-12">Let's Connect</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="mailto:shkedisaz@gmail.com"
                className="bg-white p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-neutral-900 transition-all duration-300">
                  <Mail className="w-7 h-7 text-neutral-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">Email</h3>
                <p className="text-neutral-600 text-sm break-all">shkedisaz@gmail.com</p>
              </a>
              
              <a
                href="tel:0525803062"
                className="bg-white p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-neutral-900 transition-all duration-300">
                  <Phone className="w-7 h-7 text-neutral-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">Phone</h3>
                <p className="text-neutral-600 text-sm">052-580-3062</p>
              </a>
              
              <a
                href="https://www.linkedin.com/in/shkedia-luzzatto-zeff"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-neutral-900 transition-all duration-300">
                  <Linkedin className="w-7 h-7 text-neutral-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">LinkedIn</h3>
                <p className="text-neutral-600 text-sm">Connect with me</p>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}