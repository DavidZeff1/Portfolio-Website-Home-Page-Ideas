import { motion } from 'motion/react';

export function ConceptFive() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-8 bg-gradient-to-br from-green-500 to-emerald-500 text-white">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              Fitness · 2024
            </div>
            <h1 className="text-7xl font-light leading-tight">
              FitCoach
            </h1>
            <p className="text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Connecting trainers and clients through personalized experiences
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">The Challenge</h2>
            <p className="text-2xl text-gray-600 font-light leading-relaxed">
              Virtual coaching lacked personal connection. 73% of clients dropped off within 3 months.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image */}
      <section className="px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1585624882829-f92c2d4cd89d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwdGVzdGluZyUyMHJlc2VhcmNofGVufDF8fHx8MTc2NzczNTYzMHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Research"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Research */}
      <section className="py-20 px-8 bg-green-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">User Insights</h2>
            <p className="text-2xl text-gray-700 font-light leading-relaxed mb-8">
              45 trainers and 60 clients revealed the need for better communication and celebration.
            </p>
            <div className="bg-white rounded-2xl p-8 text-left shadow-lg">
              <div className="space-y-4 text-lg text-gray-700">
                <p>→ Platform felt impersonal and robotic</p>
                <p>→ Hard to celebrate wins together</p>
                <p>→ Too much admin work for trainers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <blockquote className="text-3xl font-light text-gray-600 italic leading-relaxed">
            "I want to celebrate wins with my clients, but the platform makes it feel like homework."
          </blockquote>
          <p className="text-lg text-gray-400 mt-6">— Alex, Personal Trainer</p>
        </motion.div>
      </section>

      {/* Solution */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-500 to-emerald-500 text-white">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">The Solution</h2>
            <p className="text-2xl font-light leading-relaxed mb-12 opacity-90">
              Smart defaults, progress celebrations, and seamless trainer-client communication.
            </p>
            <div className="grid gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">Celebration Moments</h3>
                <p className="opacity-90">Automatic milestones and shared wins</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">Smart Templates</h3>
                <p className="opacity-90">Pre-built workout plans trainers can customize</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">Easy Check-ins</h3>
                <p className="opacity-90">Quick video messages and progress photos</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-20 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 gap-8">
          <motion.img
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzY3NzAwODIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Mobile design"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl"
          />
          <motion.img
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            src="https://images.unsplash.com/photo-1642052503083-bc49dd433478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdlYnNpdGUlMjBtb2NrdXB8ZW58MXx8fHwxNzY3NzM1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Web design"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* Results */}
      <section className="py-20 px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-12">The Impact</h2>
            <div className="grid grid-cols-3 gap-12">
              <div className="space-y-3">
                <div className="text-6xl font-light">↓75%</div>
                <div className="text-lg opacity-80">Admin time</div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">12K</div>
                <div className="text-lg opacity-80">Active pairs</div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">4.8/5</div>
                <div className="text-lg opacity-80">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reflection */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-light mb-6">Key Takeaway</h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Virtual doesn't have to mean impersonal. By designing for celebration and connection, we created a platform that feels human.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
