import StatusBadge from '../components/StatusBadge';
import StatusUpdateForm from './StatusUpdateForm';
import { INQUIRY_STATUSES, formatAdminDate } from './requestsConstants';

const InquiryDetailModal = ({ inquiry, onClose, onSaveStatus }) => {
  if (!inquiry) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-display font-bold text-on-surface">{inquiry.fullName}</h2>
              <StatusBadge status={inquiry.status} />
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {inquiry.email} · Submitted {formatAdminDate(inquiry.createdAt)}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close modal" className="p-1.5 rounded-xl hover:bg-surface-light-gray text-on-surface-variant">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Subject</p>
          <p className="text-sm font-semibold text-on-surface mt-1">
            {inquiry.subject || 'General Inquiry'}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">Message</p>
          <div className="bg-surface-off-white rounded-2xl p-4 border border-outline-variant/30 text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
            {inquiry.message}
          </div>
        </div>

        <StatusUpdateForm
          key={`${inquiry._id}-${inquiry.updatedAt || ''}`}
          currentStatus={inquiry.status}
          currentNotes={inquiry.adminNotes}
          statusOptions={INQUIRY_STATUSES}
          onSave={(payload) => onSaveStatus(inquiry._id, payload)}
        />
      </div>
    </div>
  );
};

export default InquiryDetailModal;
