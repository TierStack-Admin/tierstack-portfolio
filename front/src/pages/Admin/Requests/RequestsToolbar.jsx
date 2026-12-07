import {
  SERVICE_REQUEST_STATUSES,
  INQUIRY_STATUSES,
} from './requestsConstants';

const RequestsToolbar = ({
  activeTab,
  onTabChange,
  statusFilter,
  onStatusChange,
  newCounts,
}) => {
  const statuses =
    activeTab === 'requests' ? SERVICE_REQUEST_STATUSES : INQUIRY_STATUSES;

  const tabs = [
    { id: 'requests', label: 'Service Requests', newCount: newCounts.requests },
    { id: 'inquiries', label: 'General Inquiries', newCount: newCounts.inquiries },
  ];

  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 p-4 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="inline-flex bg-surface-light-gray p-1 rounded-xl border border-outline-variant/20 self-start">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all inline-flex items-center gap-2 ${
                isActive
                  ? 'bg-white text-accent-dark-green shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  tab.newCount > 0
                    ? 'bg-primary-container text-on-surface'
                    : 'bg-surface-off-white text-on-surface-variant'
                }`}
              >
                {tab.newCount} New
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onStatusChange('')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
            statusFilter === ''
              ? 'bg-accent-dark-green text-surface-off-white border-accent-dark-green'
              : 'bg-surface-off-white text-on-surface-variant border-outline-variant/40 hover:text-on-surface'
          }`}
        >
          All
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => onStatusChange(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              statusFilter === status
                ? 'bg-accent-dark-green text-surface-off-white border-accent-dark-green'
                : 'bg-surface-off-white text-on-surface-variant border-outline-variant/40 hover:text-on-surface'
            }`}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RequestsToolbar;

