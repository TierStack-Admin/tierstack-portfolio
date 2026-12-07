import { getAssetUrl } from '../../../utils/api';
import StatusBadge from '../components/StatusBadge';
import StatusUpdateForm from './StatusUpdateForm';
import { SERVICE_REQUEST_STATUSES, formatAdminDate } from './requestsConstants';

const InfoRow = ({ label, value }) => (
  <div>
    <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">{label}</p>
    <p className="text-sm font-medium text-on-surface mt-0.5 break-words">{value || '—'}</p>
  </div>
);

const TagGroup = ({ label, items }) => (
  <div>
    <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">{label}</p>
    {items?.length > 0 ? (
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="px-2.5 py-1 rounded-lg bg-surface-light-gray text-xs font-medium text-on-surface">
            {item}
          </span>
        ))}
      </div>
    ) : (
      <p className="text-sm text-on-surface-variant">—</p>
    )}
  </div>
);

const ServiceRequestModal = ({ request, onClose, onSaveStatus }) => {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl border border-outline-variant/30 w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-display font-bold text-on-surface">{request.fullName}</h2>
              <StatusBadge status={request.status} />
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              Submitted {formatAdminDate(request.createdAt)} · Preferred contact: {request.preferredContactMethod || 'email'}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close modal" className="p-1.5 rounded-xl hover:bg-surface-light-gray text-on-surface-variant">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InfoRow label="Work Email" value={request.workEmail} />
          <InfoRow label="Company" value={request.companyName} />
          <InfoRow label="Phone" value={request.phoneNumber} />
          <InfoRow label="Role" value={request.role} />
          <InfoRow label="Project Type" value={request.projectType} />
          <InfoRow label="Budget & Timeline" value={`${request.budgetRange || '—'} · ${request.timeline || '—'}`} />
          <InfoRow label="Architecture" value={request.architecturePreference} />
          <InfoRow label="NDA Required" value={request.requiresNda ? 'Yes (Mutual NDA)' : 'No'} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TagGroup label="Services Needed" items={request.servicesNeeded} />
          <TagGroup label="Target Platforms" items={request.targetPlatforms} />
        </div>

        <InfoRow label="Project Summary" value={request.projectSummary} />
        <InfoRow label="Additional Notes" value={request.additionalNotes} />

        {(request.specsUrl || request.repositoryUrl || request.attachmentUrl) && (
          <div className="pt-2 border-t border-outline-variant/20 flex flex-wrap gap-3">
            {request.specsUrl && (
              <a href={request.specsUrl} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl border border-outline-variant/50 text-xs font-semibold text-accent-dark-green hover:bg-surface-light-gray">
                Specs / Figma Link ↗
              </a>
            )}
            {request.repositoryUrl && (
              <a href={request.repositoryUrl} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl border border-outline-variant/50 text-xs font-semibold text-accent-dark-green hover:bg-surface-light-gray">
                Repository Link ↗
              </a>
            )}
            {request.attachmentUrl && (
              <a href={getAssetUrl(request.attachmentUrl)} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-secondary-fixed/40 text-xs font-semibold text-accent-dark-green hover:bg-secondary-fixed/70 inline-flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {request.attachmentName || 'Download Attachment'}
              </a>
            )}
          </div>
        )}

        <StatusUpdateForm
          key={`${request._id}-${request.updatedAt || ''}`}
          currentStatus={request.status}
          currentNotes={request.adminNotes}
          statusOptions={SERVICE_REQUEST_STATUSES}
          onSave={(payload) => onSaveStatus(request._id, payload)}
        />
      </div>
    </div>
  );
};

export default ServiceRequestModal;
