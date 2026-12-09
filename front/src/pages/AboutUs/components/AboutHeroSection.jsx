import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const AboutHeroSection = () => (
  <section className="relative overflow-hidden bg-[#0b1a13] text-surface-off-white pt-16 pb-16 md:pt-24 md:pb-20 border-b border-white/10">
    <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-secondary-fixed/15 text-secondary-fixed border border-secondary-fixed/30 mb-6">
          About TierStack
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
        className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-[1.1] mb-6"
      >
        Engineering <span className="text-[#7ec29a]">Progress</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
        className="text-base sm:text-lg md:text-xl text-surface-light-gray/85 max-w-2xl mx-auto leading-relaxed"
      >
        We build resilient, scalable software systems that empower high-growth enterprises to navigate the digital frontier with precision and confidence.
      </motion.p>
    </div>
  </section>
);

export default AboutHeroSection;
