import { motion } from "motion/react";

export function ConceptThree() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-8 bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              E-Commerce · 2024
            </div>
            <h1 className="text-7xl font-light leading-tight">
              ShopEase
            </h1>
            <p className="text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Reimagining online shopping for 5M+ users
            </p>
          </motion.div>
        </div>
      </section>

      {/* Challenge */}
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
              High cart abandonment and poor product discovery
              were costing millions in lost revenue.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="px-8 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 gap-8">
          <motion.img
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1642052503083-bc49dd433478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdlYnNpdGUlMjBtb2NrdXB8ZW58MXx8fHwxNzY3NzM1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="E-commerce"
            className="w-full aspect-square object-cover rounded-2xl shadow-xl"
          />
          <motion.img
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            src="https://images.unsplash.com/photo-1684721689079-f3cb8b07381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcHJvZHVjdHxlbnwxfHx8fDE3Njc2ODMzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Product"
            className="w-full aspect-square object-cover rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* Research */}
      <section className="py-20 px-8 bg-blue-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-6">
              User Research
            </h2>
            <p className="text-2xl text-gray-700 font-light leading-relaxed mb-8">
              2,000+ survey responses showed users wanted
              personalized recommendations and faster checkout.
            </p>
            <div className="bg-white rounded-2xl p-8 text-left shadow-lg">
              <div className="space-y-4 text-lg text-gray-700">
                <p>→ Product discovery felt overwhelming</p>
                <p>→ Checkout had too many steps</p>
                <p>
                  → Wanted recommendations based on preferences
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-20 px-8 bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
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
              Smart personalization engine, streamlined
              checkout, and AI-powered discovery.
            </p>
            <div className="grid gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Personalization
                </h3>
                <p className="opacity-90">
                  AI learns preferences and suggests products
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Quick Checkout
                </h3>
                <p className="opacity-90">
                  Reduced from 6 steps to 2
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-medium mb-2">
                  Smart Search
                </h3>
                <p className="opacity-90">
                  Visual search and voice commands
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full Width Image */}
      <section className="py-20 px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <img
            src="https://images.unsplash.com/photo-1698434156098-68e834638679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwZXhwZXJpZW5jZSUyMHdpcmVmcmFtZXxlbnwxfHx8fDE3Njc2OTM2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Design"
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
                <div className="text-6xl font-light">+34%</div>
                <div className="text-lg opacity-80">
                  Conversion rate
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">+58%</div>
                <div className="text-lg opacity-80">
                  User engagement
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-6xl font-light">4.8/5</div>
                <div className="text-lg opacity-80">
                  Satisfaction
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
              Key Learning
            </h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Personalization isn't just a nice-to-have—it's
              essential. Users expect experiences tailored to
              them, and the data shows it works.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}