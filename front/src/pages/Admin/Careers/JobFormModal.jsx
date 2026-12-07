import { useState } from 'react';
import { JOB_TYPES } from './careersConstants';

const inputStyle =
  'w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-off-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30';

const getInitialJobForm = (job) => ({
  title: job?.title || '',
  department: job?.department || '',
  location: job?.location || 'Remote',
  type: job?.type || 'Full-time',
  description: job?.description || '',
  requirementsText: Array.isArray(job?.requirements) ? job.requirements.join('\n') : '',
  isActive: job ? Boolean(job.isActive) : true,
});

const JobFormModal = ({ job, onClose, onSave }) => {
  const isEdit = Boolean(job);
  const [form, setForm] = useState(() => getInitialJobForm(job));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const requirements = form.requirementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      await onSave(
        {
          title: form.title.trim(),
          department: form.department.trim(),
          location: form.location.trim() || 'Remote',
          type: form.type,
          description: form.description.trim(),
          requirements,
          isActive: Boolean(form.isActive),
        },
        job?._id || null
      );
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job posting.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={() => !saving && onClose()}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-5">
          <h2 className="text-xl font-display font-bold text-on-surface">
            {isEdit ? 'Edit Job Posting' : 'Post New Job'}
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
              <label htmlFor="job-title" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Job Title *</label>
              <input id="job-title" name="title" value={form.title} onChange={handleChange} required placeholder="Senior Full Stack Engineer" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="job-department" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Department *</label>
              <input id="job-department" name="department" value={form.department} onChange={handleChange} required placeholder="Engineering" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="job-location" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Location</label>
              <input id="job-location" name="location" value={form.location} onChange={handleChange} placeholder="Remote" className={inputStyle} />
            </div>
            <div>
              <label htmlFor="job-type" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Employment Type</label>
              <select id="job-type" name="type" value={form.type} onChange={handleChange} className={inputStyle}>
                {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="job-description" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Description *</label>
            <textarea id="job-description" name="description" rows={4} value={form.description} onChange={handleChange} required placeholder="Role responsibilities and team overview..." className={`${inputStyle} resize-y`} />
          </div>

          <div>
            <label htmlFor="job-requirements" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Requirements (one per line)</label>
            <textarea id="job-requirements" name="requirementsText" rows={4} value={form.requirementsText} onChange={handleChange} placeholder={'5+ years Node.js & React\nMongoDB & REST API security\nCloud-native CI/CD experience'} className={`${inputStyle} resize-y`} />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-on-surface cursor-pointer pt-1">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="w-4 h-4 rounded text-accent-dark-green" />
            Active (visible on public Careers page)
          </label>

          <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 rounded-xl border border-outline-variant/50 text-sm font-medium text-on-surface hover:bg-surface-light-gray">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface disabled:opacity-50 inline-flex items-center gap-2">
              {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {saving ? 'Saving...' : isEdit ? 'Update Job' : 'Publish Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobFormModal;

