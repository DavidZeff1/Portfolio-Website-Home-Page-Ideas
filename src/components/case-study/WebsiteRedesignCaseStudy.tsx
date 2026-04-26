import { motion } from 'motion/react';
import { BackNav } from './shared/BackNav';
import { ViewMoreButton } from './shared/ViewMoreButton';
import screen1 from '../../assets/case-studies/website-redesign/screen-1.png';
import screen2 from '../../assets/case-studies/website-redesign/screen-2.png';
import screen3 from '../../assets/case-studies/website-redesign/screen-3.png';

const screens = [
  { src: screen1, alt: 'Home Ultrasound App Website Design 1' },
  { src: screen2, alt: 'Home Ultrasound App Website Design 2' },
  { src: screen3, alt: 'Home Ultrasound App Website Design 3' },
];

interface Props {
  onBack: () => void;
}

export function WebsiteRedesignCaseStudy({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-white">
      <BackNav onBack={onBack} />

      {/* Content */}
      <section className="pt-20 pb-20 px-6">
        <div className="max-w-6xl mx-auto space-y-24">
          {screens.map((screen, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img src={screen.src} alt={screen.alt} className="w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <ViewMoreButton onBack={onBack} />
    </div>
  );
}
