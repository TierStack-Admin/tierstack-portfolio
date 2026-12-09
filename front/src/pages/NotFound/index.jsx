import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => (
  <section className="min-h-[75vh] flex items-center justify-center px-4 py-20 bg-surface-off-white">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-lg w-full bg-white rounded-3xl border border-on-surface/10 shadow-sm p-8 sm:p-12 text-center"
    >
      <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed/40 text-accent-dark-green text-xs font-bold uppercase tracking-widest mb-5">
        404 · Page Not Found
      </span>
      <h1 className="text-3xl sm:text-4xl font-display font-bold text-on-surface tracking-tight mb-3">
        This route doesn&apos;t exist
      </h1>
      <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-8">
        The page you requested may have moved or been removed. Head back home or get in touch with our team.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/contact"
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-outline-variant/60 text-on-surface text-sm font-semibold hover:bg-surface-light-gray transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </motion.div>
  </section>
);

export default NotFound;

