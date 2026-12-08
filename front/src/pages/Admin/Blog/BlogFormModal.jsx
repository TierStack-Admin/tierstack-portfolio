import { useState, useEffect, useRef } from 'react';
import { getAssetUrl } from '../../../utils/api';
import { BLOG_CATEGORIES } from '../../../services/blogApi';
import { getInitialBlogForm, buildBlogFormData } from './blogFormHelpers';
import BlogCoverField from './BlogCoverField';

const inputStyle =
  'w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-off-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30';

const BlogFormModal = ({ post, onClose, onSave }) => {
  const isEdit = Boolean(post);
  const [form, setForm] = useState(() => getInitialBlogForm(post));
  const [coverFile, setCoverFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(() =>
    post?.coverImage ? getAssetUrl(post.coverImage) : ''
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const blobRef = useRef('');

  useEffect(() => {
    return () => {
      if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (error) setError('');
  };

  const handleSelectFile = (file) => {
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    const objectUrl = URL.createObjectURL(file);
    blobRef.current = objectUrl;
    setCoverFile(file);
    setPreviewUrl(objectUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const formData = buildBlogFormData(form, coverFile);
      await onSave(formData, post?._id || null);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save blog post.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={() => !saving && onClose()}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-5">
          <h2 className="text-xl font-display font-bold text-on-surface">
            {isEdit ? 'Edit Blog Post' : 'New Blog Post'}
          </h2>
          <button type="button" onClick={onClose} disabled={saving} aria-label="Close modal" className="p-1.5 rounded-xl hover:bg-surface-light-gray text-on-surface-variant">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="blog-title" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Title *</label>
              <input id="blog-title" name="title" value={form.title} onChange={handleChange} required placeholder="Scaling Distributed Event Pipelines" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="blog-slug" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Slug (optional)</label>
              <input id="blog-slug" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated-from-title" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="blog-category" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Category *</label>
              <select id="blog-category" name="category" value={form.category} onChange={handleChange} className={inputStyle}>
                {BLOG_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="blog-author" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Author Name</label>
              <input id="blog-author" name="authorName" value={form.authorName} onChange={handleChange} placeholder="TierStack Team" className={inputStyle} />
            </div>
          </div>

          <div>
            <label htmlFor="blog-excerpt" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Excerpt *</label>
            <input id="blog-excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} required placeholder="Short summary displayed on the blog listing..." className={inputStyle} />
          </div>

          <div>
            <label htmlFor="blog-content" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Content * (separate paragraphs with blank lines)</label>
            <textarea id="blog-content" name="content" rows={7} value={form.content} onChange={handleChange} required placeholder="Write the article content here..." className={`${inputStyle} resize-y`} />
          </div>

          <BlogCoverField previewUrl={previewUrl} onSelectFile={handleSelectFile} onError={setError} />

          <label className="inline-flex items-center gap-2 text-sm font-medium text-on-surface cursor-pointer pt-1">
            <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} className="w-4 h-4 rounded text-accent-dark-green" />
            Publish article (visible on public Blog)
          </label>

          <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 rounded-xl border border-outline-variant/50 text-sm font-medium text-on-surface hover:bg-surface-light-gray">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface disabled:opacity-50 inline-flex items-center gap-2">
              {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {saving ? 'Saving...' : isEdit ? 'Update Post' : 'Create Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogFormModal;

