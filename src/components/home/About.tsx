import { motion } from 'motion/react';

export function About() {
  return (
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
  );
}
