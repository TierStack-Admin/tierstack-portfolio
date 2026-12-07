import StatusBadge from '../components/StatusBadge';
import { formatAdminDate } from './requestsConstants';

const InquiriesTable = ({ inquiries, onView, onDelete }) => {
  if (inquiries.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-12 text-center shadow-sm">
        <p className="font-display font-semibold text-on-surface text-lg">
          No general inquiries found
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
              <th className="px-5 py-3.5">Sender</th>
              <th className="px-5 py-3.5">Subject</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-sm">
            {inquiries.map((inq) => (
              <tr key={inq._id} className="hover:bg-surface-off-white transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-on-surface">{inq.fullName}</p>
                  <p className="text-xs text-on-surface-variant">{inq.email}</p>
                </td>
                <td className="px-5 py-4 text-on-surface max-w-xs truncate">
                  {inq.subject || 'General Inquiry'}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={inq.status} />
                </td>
                <td className="px-5 py-4 text-xs text-on-surface-variant whitespace-nowrap">
                  {formatAdminDate(inq.createdAt)}
                </td>
                <td className="px-5 py-4 text-right whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    onClick={() => onView(inq)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-dark-green text-surface-off-white hover:bg-on-surface transition-colors"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(inq)}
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

export default InquiriesTable;

