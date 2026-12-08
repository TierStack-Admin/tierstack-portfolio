import { motion } from 'framer-motion';

const BlogHero = ({ searchQuery, onSearchChange }) => {
  return (
    <section className="relative overflow-hidden bg-[#0b1a13] text-surface-off-white pt-16 pb-16 md:pt-24 md:pb-20 border-b border-white/10">
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />
      <motion.div
        animate={{ x: [0, 25, -15, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-16 w-80 h-80 bg-secondary-fixed/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -25, 20, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 right-0 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-secondary-fixed/15 text-secondary-fixed border border-secondary-fixed/30 mb-6">
            Engineering Journal
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
        >
          Insights &amp;{' '}
          <span className="text-[#7ec29a]">Architecture</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-base sm:text-lg text-surface-light-gray/80 max-w-2xl mx-auto leading-relaxed mb-9"
        >
          Deep dives from our engineering collective on distributed systems, cloud infrastructure, security, and modern product craft.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="max-w-lg mx-auto relative"
        >
          <svg
            className="w-5 h-5 text-surface-light-gray/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search articles by title or topic..."
            aria-label="Search blog articles"
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-surface-light-gray/60 text-sm focus:outline-none focus:border-secondary-fixed focus:ring-2 focus:ring-secondary-fixed/25 backdrop-blur-md transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-light-gray/70 hover:text-white p-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;

