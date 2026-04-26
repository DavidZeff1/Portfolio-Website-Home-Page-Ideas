import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import portraitImage from '../../assets/home/portrait.png';

export function Hero() {
  return (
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
  );
}
