import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

interface ViewMoreButtonProps {
  onBack: () => void;
}

export function ViewMoreButton({ onBack }: ViewMoreButtonProps) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-12"
        >
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors text-lg"
          >
            View More Projects
            <ExternalLink className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
