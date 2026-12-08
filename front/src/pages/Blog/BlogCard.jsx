import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAssetUrl } from '../../utils/api';
import { formatBlogDate } from '../../services/blogApi';

const BlogCard = ({ post, index = 0 }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getAssetUrl(post.coverImage);
  const displayDate = formatBlogDate(post.publishedAt || post.createdAt);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
      className="bg-white rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="block relative h-52 bg-gradient-to-br from-[#0b1a13] via-[#12281e] to-[#1E332A] overflow-hidden"
      >
        {imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt={post.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full flex flex-col items-center justify-center px-6 text-center relative">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 w-10 h-10 rounded-xl bg-secondary-fixed/15 border border-secondary-fixed/30 flex items-center justify-center text-secondary-fixed mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <p className="relative z-10 text-xs text-surface-light-gray/80 font-medium line-clamp-2">
              {post.title}
            </p>
          </div>
        )}

        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0b1a13]/80 backdrop-blur-md text-secondary-fixed border border-white/15 text-[11px] font-bold uppercase tracking-wider">
          {post.category}
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant mb-3">
          <span>{displayDate}</span>
          <span className="font-medium">{post.readTimeMinutes || 3} min read</span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h2 className="text-xl font-display font-bold text-on-surface group-hover:text-accent-dark-green transition-colors mb-2 line-clamp-2">
            {post.title}
          </h2>
        </Link>

        <p className="text-sm text-on-surface-variant leading-relaxed mb-5 flex-grow line-clamp-3">
          {post.excerpt}
        </p>

        <div className="pt-3.5 border-t border-outline-variant/20 flex items-center justify-between text-sm">
          <span className="text-xs font-medium text-on-surface-variant truncate">
            {post.authorName || 'TierStack Team'}
          </span>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-accent-dark-green group-hover:text-on-surface transition-colors whitespace-nowrap"
          >
            <span>Read Article</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;
