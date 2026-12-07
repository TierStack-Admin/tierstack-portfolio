import { useState } from 'react';

const StatusUpdateForm = ({
  currentStatus,
  currentNotes,
  statusOptions,
  onSave,
}) => {
  const [status, setStatus] = useState(currentStatus || statusOptions[0]);
  const [adminNotes, setAdminNotes] = useState(currentNotes || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      await onSave({ status, adminNotes });
      setSaved(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface-light-gray/60 rounded-2xl p-4 border border-outline-variant/30 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="sm:w-52">
          <label htmlFor="admin-status-select" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
            Workflow Status
          </label>
          <select
            id="admin-status-select"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setSaved(false);
            }}
            className="w-full px-3 py-2 rounded-xl border border-outline-variant/50 bg-white text-sm font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 sm:pt-5 flex items-center justify-end gap-3">
          {saved && <span className="text-xs font-semibold text-accent-dark-green">Saved</span>}
          {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors disabled:opacity-50 inline-flex items-center gap-2"
          >
            {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="admin-notes-input" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
          Internal Admin Notes
        </label>
        <textarea
          id="admin-notes-input"
          rows={3}
          value={adminNotes}
          onChange={(e) => {
            setAdminNotes(e.target.value);
            setSaved(false);
          }}
          placeholder="Add internal review notes, follow-up dates, or assignment details..."
          className="w-full px-3 py-2 rounded-xl border border-outline-variant/50 bg-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30 resize-y"
        />
      </div>
    </form>
  );
};

export default StatusUpdateForm;
