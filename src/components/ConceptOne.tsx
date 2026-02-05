import { motion } from "motion/react";

export function ConceptOne() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-8 bg-gradient-to-br from-red-500 to-orange-500 text-white">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              Healthcare · 2024
            </div>
            <h1 className="text-7xl font-light leading-tight">
              HealthTrack
            </h1>
            <p className="text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Making healthcare accessible for 2 million
              patients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              The Challenge
            </h2>
            <p className="text-2xl text-gray-600 font-light leading-relaxed">
              68% of patients abandoned appointment booking
              before completion. The app was confusing and
              time-consuming.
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
            src="https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzY3NzAwODIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Mobile app"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Research */}
      <section className="py-20 px-8 bg-red-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              What I Discovered
            </h2>
            <p className="text-2xl text-gray-700 font-light leading-relaxed mb-8">
              Through 23 user interviews, I learned that
              patients wanted quick access without complicated
              navigation.
            </p>
            <div className="bg-white rounded-2xl p-8 text-left shadow-lg">
              <div className="space-y-4 text-lg text-gray-700">
                <p>
                  → Users wanted to skip login for basic tasks
                </p>
                <p>
                  → Medical terms created confusion and anxiety
                </p>
                <p>
                  → Too many steps to book an appointment (7
                  clicks)
                </p>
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
            "I just want to see my appointments without digging
            through menus. Why is this so complicated?"
          </blockquote>
          <p className="text-lg text-gray-400 mt-6">
            — Sarah, 42
          </p>
        </motion.div>
      </section>

      {/* Solution */}
      <section className="py-20 px-8 bg-gradient-to-br from-red-500 to-orange-500 text-white">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              The Solution
            </h2>
            <p className="text-2xl font-light leading-relaxed mb-12 opacity-90">
              I simplified the navigation and reduced booking
              from 3 levels deep to 1 quick action.
            </p>
            <div className="grid gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Quick Actions
                </h3>
                <p className="opacity-90">
                  Most common tasks right on the home screen
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Smart Defaults
                </h3>
                <p className="opacity-90">
                  Pre-filled information based on user history
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Plain Language
                </h3>
                <p className="opacity-90">
                  Replaced medical jargon with simple
                  explanations
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Design */}
      <section className="py-20 px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1642052503083-bc49dd433478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdlYnNpdGUlMjBtb2NrdXB8ZW58MXx8fHwxNzY3NzM1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Final design"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Results */}
      <section className="py-20 px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-12">
              The Impact
            </h2>
            <div className="grid grid-cols-3 gap-12">
              <div className="space-y-3">
                <div className="text-6xl font-light">↓68%</div>
                <div className="text-lg opacity-80">
                  Drop-off rate reduced
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">4.6/5</div>
                <div className="text-lg opacity-80">
                  New app rating
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">↓54%</div>
                <div className="text-lg opacity-80">
                  Fewer support tickets
                </div>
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
            <h2 className="text-3xl font-light mb-6">
              What I Learned
            </h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Healthcare is stressful—our app shouldn't add to
              that. By focusing on clarity and simplicity, we
              created something that truly helped people manage
              their health with confidence.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}