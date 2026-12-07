import { useState } from 'react';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import { useAdminPortfolio } from './useAdminPortfolio';
import PortfolioTable from './PortfolioTable';
import ProjectFormModal from './ProjectFormModal';

const PortfolioSkeleton = () => (
  <div className="bg-white rounded-2xl border border-outline-variant/20 p-6 space-y-4 animate-pulse">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="h-14 bg-surface-light-gray rounded-xl" />
    ))}
  </div>
);

const AdminPortfolio = () => {
  const {
    projects, loading, error, publishedCount, draftCount,
    retryLoad, saveProject, removeProject,
  } = useAdminPortfolio();

  const [formState, setFormState] = useState({ open: false, project: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError('');
    try {
      await removeProject(deleteTarget._id);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Failed to delete project.');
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
            Total: {projects.length}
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
          onClick={() => setFormState({ open: true, project: null })}
          className="px-5 py-2.5 rounded-xl bg-primary-container text-on-surface text-sm font-bold hover:brightness-95 transition-all shadow-sm self-start sm:self-auto"
        >
          + Add Project
        </button>
      </div>

      {deleteError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError('')} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <PortfolioSkeleton />
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-red-700 font-medium">{error}</p>
          <button type="button" onClick={retryLoad} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700">
            Retry
          </button>
        </div>
      ) : (
        <PortfolioTable
          projects={projects}
          onEdit={(project) => setFormState({ open: true, project })}
          onDelete={setDeleteTarget}
        />
      )}

      {formState.open && (
        <ProjectFormModal
          key={formState.project?._id || 'new'}
          project={formState.project}
          onClose={() => setFormState({ open: false, project: null })}
          onSave={saveProject}
        />
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Portfolio Project"
        message={`Delete "${deleteTarget?.title || ''}"? Its cover image file will also be permanently removed.`}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default AdminPortfolio;

