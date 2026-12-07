import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';

const formatShortDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const ActivityCard = ({ title, viewAllTo, items, emptyText, renderMeta }) => (
  <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden flex flex-col">
    <div className="px-6 py-4 border-b border-outline-variant/20 flex items-center justify-between">
      <h2 className="font-display font-bold text-on-surface text-base">{title}</h2>
      <Link
        to={viewAllTo}
        className="text-xs font-semibold text-accent-dark-green hover:underline"
      >
        View all →
      </Link>
    </div>

    {items.length === 0 ? (
      <p className="p-6 text-sm text-on-surface-variant text-center">{emptyText}</p>
    ) : (
      <ul className="divide-y divide-outline-variant/20">
        {items.slice(0, 5).map((item) => (
          <li key={item._id}>
            <Link
              to={viewAllTo}
              className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-surface-light-gray/50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-on-surface truncate">{item.fullName}</p>
                <p className="text-xs text-on-surface-variant truncate">{renderMeta(item)}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <StatusBadge status={item.status} />
                <span className="text-xs text-on-surface-variant hidden sm:inline">
                  {formatShortDate(item.createdAt)}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const RecentActivityPanels = ({ serviceRequests, inquiries }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <ActivityCard
      title="Latest Service Requests"
      viewAllTo="/admin/requests?tab=requests"
      items={serviceRequests}
      emptyText="No service requests submitted yet."
      renderMeta={(item) =>
        item.companyName ? `${item.companyName} · ${item.projectType}` : item.projectType
      }
    />
    <ActivityCard
      title="Latest Inquiries"
      viewAllTo="/admin/requests?tab=inquiries"
      items={inquiries}
      emptyText="No general inquiries submitted yet."
      renderMeta={(item) => item.subject || item.email}
    />
  </div>
);

export default RecentActivityPanels;

