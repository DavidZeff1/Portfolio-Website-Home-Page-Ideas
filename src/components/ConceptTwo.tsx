import { motion } from "motion/react";

export function ConceptTwo() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-8 bg-gradient-to-br from-amber-500 to-yellow-500 text-white">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              Finance · 2024
            </div>
            <h1 className="text-7xl font-light leading-tight">
              Banking Reimagined
            </h1>
            <p className="text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Helping millennials take control of their finances
            </p>
          </motion.div>
        </div>
      </section>

      {/* Context */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              The Problem
            </h2>
            <p className="text-2xl text-gray-600 font-light leading-relaxed">
              Users were leaving for fintech competitors with
              better insights and simpler interfaces. We were
              losing the race.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image */}
      <section className="px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1505209487757-5114235191e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBkZXNrJTIwbWluaW1hbHxlbnwxfHx8fDE3Njc2ODg1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Research"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Research */}
      <section className="py-20 px-8 bg-amber-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              What Users Wanted
            </h2>
            <p className="text-2xl text-gray-700 font-light leading-relaxed mb-8">
              30+ interviews revealed users wanted automatic
              insights without manual tracking.
            </p>
            <div className="bg-white rounded-2xl p-8 text-left shadow-lg">
              <div className="space-y-4 text-lg text-gray-700">
                <p>
                  → Understand spending patterns automatically
                </p>
                <p>
                  → Feel encouraged, not judged about finances
                </p>
                <p>→ Visual progress toward goals</p>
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
            "I want to understand where my money goes without
            having to manually track every purchase."
          </blockquote>
          <p className="text-lg text-gray-400 mt-6">
            — Marcus, 28
          </p>
        </motion.div>
      </section>

      {/* Solution */}
      <section className="py-20 px-8 bg-gradient-to-br from-amber-500 to-yellow-500 text-white">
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
              Intelligent auto-categorization, visual insights,
              and one-tap transactions.
            </p>
            <div className="grid gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Smart Insights
                </h3>
                <p className="opacity-90">
                  Auto-categorization and spending patterns
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Quick Actions
                </h3>
                <p className="opacity-90">
                  One-tap payments from any screen
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Goal Tracking
                </h3>
                <p className="opacity-90">
                  Visual progress with encouragement
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image */}
      <section className="py-20 px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzY3NzAwODIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Solution"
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
              The Results
            </h2>
            <div className="grid grid-cols-3 gap-12">
              <div className="space-y-3">
                <div className="text-6xl font-light">+47%</div>
                <div className="text-lg opacity-80">
                  User engagement
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">4.7/5</div>
                <div className="text-lg opacity-80">
                  App rating
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">156K</div>
                <div className="text-lg opacity-80">
                  New users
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
              Key Takeaway
            </h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Empathy drives great design. By understanding what
              frustrated users, we created something personal
              and helpful rather than corporate and cold.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}