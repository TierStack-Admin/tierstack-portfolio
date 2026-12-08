import { motion } from 'framer-motion';

const BlogFilterBar = ({
  categories,
  activeCategory,
  onSelectCategory,
  resultCount,
}) => {
  const options = ['All', ...categories];

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-outline-variant/30 pb-5">
      <div className="flex flex-wrap items-center gap-2">
        {options.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                isActive
                  ? 'text-surface-off-white'
                  : 'text-on-surface-variant hover:text-on-surface bg-white border border-outline-variant/30'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeBlogCategory"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-accent-dark-green rounded-xl shadow-sm"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant whitespace-nowrap">
        {resultCount} {resultCount === 1 ? 'Article' : 'Articles'}
      </p>
    </div>
  );
};

export default BlogFilterBar;

