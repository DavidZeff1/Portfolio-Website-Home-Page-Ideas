import { motion } from "motion/react";

export function ConceptFour() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-8 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              Travel · 2024
            </div>
            <h1 className="text-7xl font-light leading-tight">
              TripSync
            </h1>
            <p className="text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Making group trip planning collaborative and fun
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
            <h2 className="text-4xl font-light mb-6">
              The Problem
            </h2>
            <p className="text-2xl text-gray-600 font-light leading-relaxed">
              Planning group trips was chaotic. Scattered
              messages and unclear decisions killed momentum.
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
            src="https://images.unsplash.com/photo-1698434156098-68e834638679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwZXhwZXJpZW5jZSUyMHdpcmVmcmFtZXxlbnwxfHx8fDE3Njc2OTM2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Wireframes"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Insight */}
      <section className="py-20 px-8 bg-purple-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              The Discovery
            </h2>
            <p className="text-2xl text-gray-700 font-light leading-relaxed mb-8">
              78% of users abandoned group trip planning due to
              coordination difficulties.
            </p>
            <div className="bg-white rounded-2xl p-8 text-left shadow-lg">
              <div className="space-y-4 text-lg text-gray-700">
                <p>→ Too many messaging threads to track</p>
                <p>→ No clear way to make group decisions</p>
                <p>→ Budget discussions were awkward</p>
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
            "We start planning trips with friends but never
            actually book anything."
          </blockquote>
          <p className="text-lg text-gray-400 mt-6">
            — Maya, 28
          </p>
        </motion.div>
      </section>

      {/* Solution */}
      <section className="py-20 px-8 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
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
              Collaborative planning with voting, shared
              budgets, and integrated group chat.
            </p>
            <div className="grid gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Group Voting
                </h3>
                <p className="opacity-90">
                  Everyone votes on destinations and dates
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Shared Budget
                </h3>
                <p className="opacity-90">
                  Transparent budget tracking for the group
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Unified Chat
                </h3>
                <p className="opacity-90">
                  All trip planning in one place
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image */}
      <section className="py-20 px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1624066969854-d325180e1670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBwcm90b3R5cGV8ZW58MXx8fHwxNzY3NjI1ODkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Prototype"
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
                <div className="text-6xl font-light">+89%</div>
                <div className="text-lg opacity-80">
                  Trip completion
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">250K</div>
                <div className="text-lg opacity-80">
                  Active users
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">4.9/5</div>
                <div className="text-lg opacity-80">
                  App rating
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
              Group coordination is hard. By making decisions
              transparent and easy, we turned planning from a
              chore into an exciting part of the trip.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}