import { useState, useEffect, useRef } from 'react';
import { getAssetUrl } from '../../../utils/api';
import { getInitialProjectForm, buildProjectFormData } from './projectFormHelpers';
import ProjectImageField from './ProjectImageField';

const inputStyle =
  'w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-off-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30';

const ProjectFormModal = ({ project, onClose, onSave }) => {
  const isEdit = Boolean(project);
  const [form, setForm] = useState(() => getInitialProjectForm(project));
  const [coverFile, setCoverFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(() =>
    project?.coverImage ? getAssetUrl(project.coverImage) : ''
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
    if (!isEdit && !coverFile) {
      setError('Cover image is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const formData = buildProjectFormData(form, coverFile);
      await onSave(formData, project?._id || null);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={() => !saving && onClose()}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-5">
          <h2 className="text-xl font-display font-bold text-on-surface">
            {isEdit ? 'Edit Project' : 'Add Portfolio Project'}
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
              <label htmlFor="proj-title" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Title *</label>
              <input id="proj-title" name="title" value={form.title} onChange={handleChange} required placeholder="FinPulse Treasury Portal" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="proj-slug" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Slug (optional)</label>
              <input id="proj-slug" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated-from-title" className={inputStyle} />
              <p className="text-[11px] text-on-surface-variant mt-1">Auto-generates from title if blank on create.</p>
            </div>
            <div>
              <label htmlFor="proj-client" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Client</label>
              <input id="proj-client" name="client" value={form.client} onChange={handleChange} placeholder="Internal Project" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="proj-tech" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Technologies (comma-separated)</label>
              <input id="proj-tech" name="technologies" value={form.technologies} onChange={handleChange} placeholder="React, Node.js, MongoDB" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="proj-liveUrl" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Live URL</label>
              <input id="proj-liveUrl" name="liveUrl" type="url" value={form.liveUrl} onChange={handleChange} placeholder="https://example.com" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="proj-githubUrl" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">GitHub URL</label>
              <input id="proj-githubUrl" name="githubUrl" type="url" value={form.githubUrl} onChange={handleChange} placeholder="https://github.com/org/repo" className={inputStyle} />
            </div>
          </div>

          <div>
            <label htmlFor="proj-summary" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Summary *</label>
            <input id="proj-summary" name="summary" value={form.summary} onChange={handleChange} required placeholder="Concise one-line project summary" className={inputStyle} />
          </div>

          <div>
            <label htmlFor="proj-description" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Description *</label>
            <textarea id="proj-description" name="description" rows={3} value={form.description} onChange={handleChange} required placeholder="Architecture highlights, scale, and outcomes..." className={`${inputStyle} resize-y`} />
          </div>

          <ProjectImageField previewUrl={previewUrl} isEdit={isEdit} onSelectFile={handleSelectFile} onError={setError} />

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-on-surface cursor-pointer">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="w-4 h-4 rounded text-accent-dark-green" />
              Featured Project
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-on-surface cursor-pointer">
              <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} className="w-4 h-4 rounded text-accent-dark-green" />
              Published (visible publicly)
            </label>
          </div>

          <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 rounded-xl border border-outline-variant/50 text-sm font-medium text-on-surface hover:bg-surface-light-gray">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface disabled:opacity-50 inline-flex items-center gap-2">
              {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {saving ? 'Saving...' : isEdit ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormModal;

