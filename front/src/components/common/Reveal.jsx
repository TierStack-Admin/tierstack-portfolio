import { motion } from 'framer-motion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const Reveal = ({ children, delay = 0, y = 16, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.5, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
