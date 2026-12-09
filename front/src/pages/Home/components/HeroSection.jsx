import { motion } from 'framer-motion';
import Button from '../../../components/common/Button';
import HeroShowcase from './HeroShowcase';

const EASE = [0.22, 1, 0.36, 1];

const HeroSection = ({ onRequestService, onExploreServices }) => {
  return (
    <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-secondary-fixed/50 text-accent-dark-green mb-6 border border-secondary-fixed">
              Next-Gen B2B Digital Engineering
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-accent-dark-green tracking-tight leading-[1.08] mb-6"
          >
            We Build Technology That Moves Businesses Forward
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="text-base sm:text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-sans mb-10 leading-relaxed"
          >
            Transform your operations with scalable, secure, and resilient software systems designed for the modern enterprise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-sm" onClick={onRequestService}>
              Request a Service
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={onExploreServices}>
              Explore Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
