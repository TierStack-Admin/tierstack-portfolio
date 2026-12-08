import { useState, useEffect } from 'react';
import {
  fetchBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../../../services/blogApi';

export const useAdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchBlogPosts()
      .then((list) => {
        if (active) {
          setPosts(list);
          setError('');
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load blog posts.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retryLoad = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  const savePost = async (formData, editId = null) => {
    if (editId) {
      const updated = await updateBlogPost(editId, formData);
      setPosts((prev) => prev.map((p) => (p._id === editId ? updated : p)));
      return updated;
    }
    const created = await createBlogPost(formData);
    setPosts((prev) => [created, ...prev]);
    return created;
  };

  const removePost = async (id) => {
    await deleteBlogPost(id);
    setPosts((prev) => prev.filter((p) => p._id !== id));
  };

  const publishedCount = posts.filter((p) => p.isPublished).length;
  const draftCount = posts.length - publishedCount;

  return {
    posts,
    loading,
    error,
    publishedCount,
    draftCount,
    retryLoad,
    savePost,
    removePost,
  };
};

