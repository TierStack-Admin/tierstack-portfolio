import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ArticleNotFound = ({ notFound, error }) => (
  <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-surface-off-white">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg w-full bg-white rounded-3xl border border-outline-variant/30 p-10 text-center shadow-md"
    >
      <span className="inline-block px-3 py-1 rounded-full bg-secondary-fixed/40 text-accent-dark-green text-xs font-bold uppercase tracking-wider mb-4">
        {notFound ? '404 · Not Found' : 'Error'}
      </span>
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-on-surface mb-2">
        {notFound ? 'Article Not Found' : 'Unable to Load Article'}
      </h1>
      <p className="text-sm text-on-surface-variant mb-7 leading-relaxed">
        {notFound
          ? 'The story you are looking for does not exist or has been unpublished.'
          : error}
      </p>
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors"
      >
        ← Back to Journal
      </Link>
    </motion.div>
  </div>
);

export default ArticleNotFound;

