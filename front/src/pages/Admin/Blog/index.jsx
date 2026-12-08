import { useState } from 'react';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { useAdminBlog } from './useAdminBlog';
import BlogTable from './BlogTable';
import BlogFormModal from './BlogFormModal';

const BlogAdminSkeleton = () => (
  <div className="bg-white rounded-2xl border border-outline-variant/20 p-6 space-y-4 animate-pulse">
    {[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-surface-light-gray rounded-xl" />)}
  </div>
);

const AdminBlog = () => {
  const {
    posts, loading, error, publishedCount, draftCount,
    retryLoad, savePost, removePost,
  } = useAdminBlog();

  const [formState, setFormState] = useState({ open: false, post: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError('');
    try {
      await removePost(deleteTarget._id);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Failed to delete blog post.');
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-surface-light-gray text-xs font-semibold text-on-surface">
            Total: {posts.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-secondary-fixed/50 text-xs font-semibold text-accent-dark-green">
            Published: {publishedCount}
          </span>
          <span className="px-3 py-1 rounded-full bg-surface-light-gray text-xs font-semibold text-on-surface-variant">
            Drafts: {draftCount}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFormState({ open: true, post: null })}
          className="px-5 py-2.5 rounded-xl bg-primary-container text-on-surface text-sm font-bold hover:brightness-95 transition-all shadow-sm self-start sm:self-auto"
        >
          + New Post
        </button>
      </div>

      {deleteError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError('')} className="text-xs font-semibold underline">Dismiss</button>
        </div>
      )}

      {loading ? (
        <BlogAdminSkeleton />
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-red-700 font-medium">{error}</p>
          <button type="button" onClick={retryLoad} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700">
            Retry
          </button>
        </div>
      ) : (
        <BlogTable
          posts={posts}
          onEdit={(post) => setFormState({ open: true, post })}
          onDelete={setDeleteTarget}
        />
      )}

      {formState.open && (
        <BlogFormModal
          key={formState.post?._id || 'new'}
          post={formState.post}
          onClose={() => setFormState({ open: false, post: null })}
          onSave={savePost}
        />
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Blog Post"
        message={`Delete "${deleteTarget?.title || ''}"? Any uploaded cover image will also be permanently removed.`}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default AdminBlog;

