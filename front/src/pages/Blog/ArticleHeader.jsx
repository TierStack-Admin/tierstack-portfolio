import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatBlogDate } from '../../services/blogApi';

const getInitials = (name) =>
  String(name || 'T')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

const ArticleHeader = ({ post, hasCoverImage }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header
      className={`relative overflow-hidden bg-[#0b1a13] text-surface-off-white pt-12 ${
        hasCoverImage ? 'pb-24 sm:pb-32' : 'pb-16 sm:pb-20'
      }`}
    >
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-80 h-80 bg-secondary-fixed/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-secondary-fixed hover:text-white transition-colors mb-8"
          >
            <span>←</span>
            <span>Back to Journal</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex flex-wrap items-center gap-3 text-xs font-medium text-surface-light-gray/80 mb-5"
        >
          <span className="px-3 py-1 rounded-full bg-secondary-fixed/15 text-secondary-fixed border border-secondary-fixed/30 font-bold uppercase tracking-wider">
            {post.category}
          </span>
          <span>{formatBlogDate(post.publishedAt || post.createdAt)}</span>
          <span>·</span>
          <span>{post.readTimeMinutes || 3} min read</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white leading-[1.12] mb-8"
        >
          {post.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed/20 border border-secondary-fixed/40 text-secondary-fixed font-display font-bold text-sm flex items-center justify-center">
              {getInitials(post.authorName)}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{post.authorName || 'TierStack Team'}</p>
              <p className="text-xs text-surface-light-gray/70">TierStack Editorial</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-2 ${
              copied
                ? 'bg-secondary-fixed text-accent-dark-green border-secondary-fixed'
                : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {copied ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              )}
            </svg>
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </motion.div>
      </div>
    </header>
  );
};

export default ArticleHeader;

