import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAssetUrl } from '../../utils/api';
import { formatBlogDate } from '../../services/blogApi';

const getInitials = (name) =>
  String(name || 'T')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

const FeaturedBlogCard = ({ post }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getAssetUrl(post.coverImage);
  const displayDate = formatBlogDate(post.publishedAt || post.createdAt);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="bg-white rounded-3xl overflow-hidden border border-outline-variant/30 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-gradient-to-br from-[#0b1a13] via-[#12281e] to-[#1E332A] overflow-hidden"
      >
        {imageUrl && !imageError ? (
          <>
            <img
              src={imageUrl}
              alt={post.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a13]/45 via-transparent to-transparent" />
          </>
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center relative">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a7f2cb_1px,transparent_1px)] [background-size:18px_18px]" />
            <span className="relative z-10 px-4 py-1.5 rounded-full bg-secondary-fixed/20 text-secondary-fixed border border-secondary-fixed/30 text-xs font-bold uppercase tracking-widest mb-3">
              {post.category}
            </span>
            <p className="relative z-10 text-xl font-display font-bold text-white/90 max-w-md line-clamp-2">
              {post.title}
            </p>
          </div>
        )}
      </Link>

      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-surface text-xs font-bold uppercase tracking-wider">
              Latest Story
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary-fixed/40 text-accent-dark-green text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
          </div>

          <Link to={`/blog/${post.slug}`}>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-on-surface tracking-tight leading-snug group-hover:text-accent-dark-green transition-colors mb-3">
              {post.title}
            </h2>
          </Link>

          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-8 pt-5 border-t border-outline-variant/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-accent-dark-green text-secondary-fixed font-display font-bold text-xs flex items-center justify-center flex-shrink-0">
              {getInitials(post.authorName)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-on-surface truncate">
                {post.authorName || 'TierStack Team'}
              </p>
              <p className="text-xs text-on-surface-variant">
                {displayDate} · {post.readTimeMinutes || 3} min read
              </p>
            </div>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark-green whitespace-nowrap"
          >
            <span>Read</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default FeaturedBlogCard;

