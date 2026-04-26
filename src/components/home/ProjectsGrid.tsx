import { motion } from 'motion/react';
import { projects } from '../../data/projects';

interface ProjectsGridProps {
  onProjectClick: (projectId: number) => void;
}

export function ProjectsGrid({ onProjectClick }: ProjectsGridProps) {
  return (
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
  );
}
