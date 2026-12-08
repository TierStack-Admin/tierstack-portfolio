import { useState, useEffect, useMemo } from 'react';
import { fetchBlogPosts } from '../../services/blogApi';

export const useBlogPosts = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    const categoryParam = activeCategory === 'All' ? '' : activeCategory;

    fetchBlogPosts({ category: categoryParam })
      .then((list) => {
        if (active) {
          setPosts(list);
          setError('');
        }
      })
      .catch(() => {
        if (active) setError('Unable to load articles. Please try again later.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeCategory, reloadKey]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter(
      (post) =>
        post.title?.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;
    setLoading(true);
    setError('');
    setActiveCategory(category);
  };

  const retryLoad = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    if (activeCategory !== 'All') {
      setLoading(true);
      setError('');
      setActiveCategory('All');
    }
  };

  return {
    activeCategory,
    searchQuery,
    setSearchQuery,
    filteredPosts,
    loading,
    error,
    handleCategoryChange,
    retryLoad,
    clearFilters,
  };
};

