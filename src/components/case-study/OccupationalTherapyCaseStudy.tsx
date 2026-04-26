import { motion } from 'motion/react';
import { BackNav } from './shared/BackNav';
import { ViewMoreButton } from './shared/ViewMoreButton';
import screen1 from '../../assets/case-studies/occupational-therapy/screen-1.png';
import screen2 from '../../assets/case-studies/occupational-therapy/screen-2.png';
import screen3 from '../../assets/case-studies/occupational-therapy/screen-3.png';
import screen4 from '../../assets/case-studies/occupational-therapy/screen-4.png';
import screen5 from '../../assets/case-studies/occupational-therapy/screen-5.png';

const screens = [
  { src: screen1, alt: 'FoloApp Occupational Therapy App 1' },
  { src: screen2, alt: 'FoloApp Occupational Therapy App 2' },
  { src: screen3, alt: 'FoloApp Occupational Therapy App 3' },
  { src: screen4, alt: 'FoloApp Occupational Therapy App 4' },
  { src: screen5, alt: 'FoloApp Occupational Therapy App 5' },
];

interface Props {
  onBack: () => void;
}

export function OccupationalTherapyCaseStudy({ onBack }: Props) {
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
