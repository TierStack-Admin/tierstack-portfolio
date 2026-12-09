import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProjectDetailHeader = ({ project, hasCoverImage }) => (
  <header
    className={`relative overflow-hidden bg-[#0b1a13] text-surface-off-white pt-12 ${
      hasCoverImage ? 'pb-24 sm:pb-32' : 'pb-16 sm:pb-20'
    }`}
  >
    <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />

    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-secondary-fixed hover:text-white transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to Services</span>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center gap-2.5 mb-5"
      >
        <span className="px-3 py-1 rounded-full bg-secondary-fixed/15 text-secondary-fixed border border-secondary-fixed/30 text-xs font-bold uppercase tracking-wider">
          {project.client || 'Internal Project'}
        </span>
        {project.isFeatured && (
          <span className="px-3 py-1 rounded-full bg-primary-container text-on-surface text-xs font-bold uppercase tracking-wider">
            Featured
          </span>
        )}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white leading-[1.12] mb-4"
      >
        {project.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="text-base sm:text-lg text-surface-light-gray/85 max-w-2xl leading-relaxed mb-7"
      >
        {project.summary}
      </motion.p>

      {(project.liveUrl || project.githubUrl) && (
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-surface text-sm font-semibold hover:brightness-95 transition-all"
            >
              <span>Live Demo</span>
              <span>↗</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
            >
              <span>Source Code</span>
              <span>↗</span>
            </a>
          )}
        </div>
      )}
    </div>
  </header>
);

export default ProjectDetailHeader;

