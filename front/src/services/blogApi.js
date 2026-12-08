import api from '../utils/api';

export const BLOG_CATEGORIES = [
  'Engineering',
  'Architecture',
  'Product',
  'Design',
  'DevOps',
  'Company',
];

const MULTIPART_CONFIG = {
  headers: { 'Content-Type': 'multipart/form-data' },
};

export const fetchBlogPosts = async ({ category = '' } = {}) => {
  const params = category ? { category } : {};
  const { data } = await api.get('/blog', { params });
  return data?.data || [];
};

export const fetchBlogPostBySlug = async (slug) => {
  const { data } = await api.get(`/blog/${slug}`);
  return data?.data;
};

export const createBlogPost = async (formData) => {
  const { data } = await api.post('/blog', formData, MULTIPART_CONFIG);
  return data?.data;
};

export const updateBlogPost = async (id, formData) => {
  const { data } = await api.put(`/blog/${id}`, formData, MULTIPART_CONFIG);
  return data?.data;
};

export const deleteBlogPost = async (id) => {
  await api.delete(`/blog/${id}`);
};

export const formatBlogDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

