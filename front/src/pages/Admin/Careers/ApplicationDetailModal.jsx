import { useState } from 'react';
import { getAssetUrl } from '../../../utils/api';
import StatusBadge from '../components/StatusBadge';
import { APPLICATION_STATUSES, formatCareerDate } from './careersConstants';

const ApplicationDetailModal = ({ application, onClose, onSaveStatus }) => {
  const [status, setStatus] = useState(() => application?.status || 'Pending');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  if (!application) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      await onSaveStatus(application._id, status);
      setSaved(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-display font-bold text-on-surface">{application.fullName}</h2>
              <StatusBadge status={application.status} />
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              Applied {formatCareerDate(application.createdAt)}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close modal" className="p-1.5 rounded-xl hover:bg-surface-light-gray text-on-surface-variant">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Email</p>
            <p className="font-medium text-on-surface mt-0.5">{application.email}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Phone</p>
            <p className="font-medium text-on-surface mt-0.5">{application.phone || '—'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Role</p>
            <p className="font-medium text-on-surface mt-0.5">{application.jobId?.title || 'Deleted Job'}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Department</p>
            <p className="font-medium text-on-surface mt-0.5">{application.jobId?.department || '—'}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">Cover Letter</p>
          <div className="bg-surface-off-white rounded-2xl p-4 border border-outline-variant/30 text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
            {application.coverLetter || 'No cover letter provided.'}
          </div>
        </div>

        {application.resumeUrl && (
          <div>
            <a
              href={getAssetUrl(application.resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-fixed/40 text-accent-dark-green text-sm font-semibold hover:bg-secondary-fixed/70 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              View / Download Resume
            </a>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-surface-light-gray/60 rounded-2xl p-4 border border-outline-variant/30 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="sm:w-56">
            <label htmlFor="app-status-select" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Application Status
            </label>
            <select
              id="app-status-select"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2 rounded-xl border border-outline-variant/50 bg-white text-sm font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30"
            >
              {APPLICATION_STATUSES.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-3">
            {saved && <span className="text-xs font-semibold text-accent-dark-green">Saved</span>}
            {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface disabled:opacity-50 inline-flex items-center gap-2">
              {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {saving ? 'Saving...' : 'Save Status'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationDetailModal;

