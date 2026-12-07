import StatusBadge from '../components/StatusBadge';
import { formatAdminDate } from './requestsConstants';

const ServiceRequestsTable = ({ requests, onView, onDelete }) => {
  if (requests.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-12 text-center shadow-sm">
        <p className="font-display font-semibold text-on-surface text-lg">
          No service requests found
        </p>
        <p className="text-sm text-on-surface-variant mt-1">
          Try clearing the status filter or check back after new submissions.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-light-gray/70 border-b border-outline-variant/30 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-5 py-3.5">Client</th>
              <th className="px-5 py-3.5">Project Type</th>
              <th className="px-5 py-3.5">Budget &amp; Timeline</th>
              <th className="px-5 py-3.5">NDA</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-sm">
            {requests.map((req) => (
              <tr key={req._id} className="hover:bg-surface-off-white transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-on-surface">{req.fullName}</p>
                  <p className="text-xs text-on-surface-variant">
                    {req.companyName || req.workEmail}
                  </p>
                </td>
                <td className="px-5 py-4 text-on-surface font-medium">
                  {req.projectType}
                </td>
                <td className="px-5 py-4">
                  <p className="text-on-surface font-medium">{req.budgetRange || '—'}</p>
                  <p className="text-xs text-on-surface-variant">{req.timeline || '—'}</p>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-md text-xs font-semibold ${
                      req.requiresNda
                        ? 'bg-secondary-fixed/50 text-accent-dark-green'
                        : 'bg-surface-light-gray text-on-surface-variant'
                    }`}
                  >
                    {req.requiresNda ? 'Required' : 'No'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={req.status} />
                </td>
                <td className="px-5 py-4 text-xs text-on-surface-variant whitespace-nowrap">
                  {formatAdminDate(req.createdAt)}
                </td>
                <td className="px-5 py-4 text-right whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    onClick={() => onView(req)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-dark-green text-surface-off-white hover:bg-on-surface transition-colors"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(req)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceRequestsTable;

