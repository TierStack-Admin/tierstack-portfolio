import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const ContactHeader = () => (
  <div className="max-w-3xl mx-auto text-center mb-10">
    <motion.h1
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="text-4xl sm:text-5xl font-display font-bold text-accent-dark-green tracking-tight mb-3"
    >
      Get in Touch
    </motion.h1>
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
      className="text-base sm:text-lg text-on-surface-variant font-sans"
    >
      How can we help accelerate your business?
    </motion.p>
  </div>
);

export default ContactHeader;
