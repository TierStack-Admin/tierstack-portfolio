import { motion, useScroll, useSpring } from 'framer-motion';

const ReadingProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left bg-gradient-to-r from-[#7ec29a] to-primary-container"
    />
  );
};

export default ReadingProgressBar;

