import { motion } from "motion/react";
import { Mail, Linkedin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-neutral-100">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-semibold text-neutral-900 mb-12">
            Let's Connect
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="mailto:shkediaz@gmail.com"
              className="bg-white p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-neutral-900 transition-all duration-300">
                <Mail className="w-7 h-7 text-neutral-700 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Email</h3>
              <p className="text-neutral-600 text-sm break-all">
                shkediaz@gmail.com
              </p>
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
  );
}
