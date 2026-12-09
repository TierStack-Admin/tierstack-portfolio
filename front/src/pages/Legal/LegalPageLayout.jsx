import { motion } from 'framer-motion';

const LegalPageLayout = ({ eyebrow, title, lastUpdated, children }) => (
  <div className="bg-surface-off-white min-h-screen">
    <header className="relative overflow-hidden bg-[#0b1a13] text-surface-off-white py-14 md:py-20 border-b border-white/10">
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed/15 text-secondary-fixed border border-secondary-fixed/30 text-xs font-bold uppercase tracking-widest mb-4">
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight mb-3">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-surface-light-gray/75">
            Last updated: {lastUpdated}
          </p>
        </motion.div>
      </div>
    </header>

    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="bg-white rounded-3xl border border-on-surface/10 shadow-sm p-6 sm:p-10 space-y-8 text-on-surface/90 leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

export default LegalPageLayout;

