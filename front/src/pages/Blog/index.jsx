import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { BLOG_CATEGORIES } from '../../services/blogApi';
import CtaBanner from '../../components/common/CtaBanner';
import { useBlogPosts } from './useBlogPosts';
import BlogHero from './BlogHero';
import BlogFilterBar from './BlogFilterBar';
import FeaturedBlogCard from './FeaturedBlogCard';
import BlogCard from './BlogCard';

const BlogSkeleton = () => (
  <div className="space-y-8 animate-pulse">
    <div className="h-80 bg-white rounded-3xl border border-outline-variant/20" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-80 bg-white rounded-2xl border border-outline-variant/20" />
      ))}
    </div>
  </div>
);

const Blog = () => {
  const navigate = useNavigate();
  const {
    activeCategory,
    searchQuery,
    setSearchQuery,
    filteredPosts,
    loading,
    error,
    handleCategoryChange,
    retryLoad,
    clearFilters,
  } = useBlogPosts();

  const showFeatured =
    activeCategory === 'All' && !searchQuery.trim() && filteredPosts.length > 0;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="w-full bg-surface-off-white min-h-screen">
      <BlogHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
        <BlogFilterBar
          categories={BLOG_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={handleCategoryChange}
          resultCount={filteredPosts.length}
        />

        {loading ? (
          <BlogSkeleton />
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <p className="text-red-700 font-medium mb-4">{error}</p>
            <button
              type="button"
              onClick={retryLoad}
              className="px-5 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-white border border-outline-variant/30 rounded-3xl p-12 text-center shadow-sm">
            <h2 className="text-xl font-display font-semibold text-on-surface mb-2">
              No matching articles
            </h2>
            <p className="text-on-surface-variant text-sm mb-6">
              Try another category or clear your search query to browse all published stories.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-2.5 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {showFeatured && <FeaturedBlogCard post={filteredPosts[0]} />}
            {gridPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {gridPosts.map((post, index) => (
                    <BlogCard key={post._id || post.slug} post={post} index={index} />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="pb-20 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CtaBanner
          headline="Have a project in mind? Let's engineer it together."
          subheadline="Schedule a consultation with our architects to scope your next platform."
          buttonText="Start a Conversation"
          buttonAction={() => navigate('/contact')}
          variant="dark"
        />
      </section>
    </div>
  );
};

export default Blog;
