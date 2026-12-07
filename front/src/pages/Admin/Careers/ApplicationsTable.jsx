import StatusBadge from '../components/StatusBadge';
import { formatCareerDate } from './careersConstants';

const ApplicationsTable = ({ applications, onView, onDelete }) => {
  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-12 text-center shadow-sm">
        <p className="font-display font-semibold text-on-surface text-lg">No applications found</p>
        <p className="text-sm text-on-surface-variant mt-1">Try adjusting your status or job filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-light-gray/70 border-b border-outline-variant/30 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-5 py-3.5">Applicant</th>
              <th className="px-5 py-3.5">Job Title</th>
              <th className="px-5 py-3.5">Phone</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Applied Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-sm">
            {applications.map((app) => (
              <tr key={app._id} className="hover:bg-surface-off-white transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-on-surface">{app.fullName}</p>
                  <p className="text-xs text-on-surface-variant">{app.email}</p>
                </td>
                <td className="px-5 py-4 font-medium text-on-surface">
                  {app.jobId?.title || 'Deleted Job'}
                </td>
                <td className="px-5 py-4 text-on-surface-variant">{app.phone || '—'}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={app.status} />
                </td>
                <td className="px-5 py-4 text-xs text-on-surface-variant whitespace-nowrap">
                  {formatCareerDate(app.createdAt)}
                </td>
                <td className="px-5 py-4 text-right whitespace-nowrap space-x-2">
                  <button type="button" onClick={() => onView(app)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-dark-green text-surface-off-white hover:bg-on-surface transition-colors">
                    View
                  </button>
                  <button type="button" onClick={() => onDelete(app)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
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

export default ApplicationsTable;

