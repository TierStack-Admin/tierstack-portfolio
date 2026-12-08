import { useState, useEffect } from 'react';
import { fetchBlogPosts } from '../../services/blogApi';
import BlogCard from './BlogCard';

const RelatedPosts = ({ currentSlug }) => {
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let active = true;
    fetchBlogPosts()
      .then((list) => {
        if (!active) return;
        const others = list.filter((item) => item.slug !== currentSlug).slice(0, 3);
        setRelated(others);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [currentSlug]);

  if (related.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-on-surface">
          More from TierStack
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {related.map((item, index) => (
          <BlogCard key={item._id || item.slug} post={item} index={index} />
        ))}
      </div>
    </section>
  );
};

export default RelatedPosts;

