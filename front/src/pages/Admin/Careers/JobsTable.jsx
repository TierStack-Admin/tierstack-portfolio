import StatusBadge from '../components/StatusBadge';
import { formatCareerDate } from './careersConstants';

const JobsTable = ({ jobs, onEdit, onDelete }) => {
  if (jobs.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-outline-variant/30 p-12 text-center shadow-sm">
        <p className="font-display font-semibold text-on-surface text-lg">No job openings posted</p>
        <p className="text-sm text-on-surface-variant mt-1">Click &ldquo;+ Post Job&rdquo; to publish a new role.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-light-gray/70 border-b border-outline-variant/30 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-5 py-3.5">Title</th>
              <th className="px-5 py-3.5">Department</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5">Type</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Created</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 text-sm">
            {jobs.map((job) => (
              <tr key={job._id} className="hover:bg-surface-off-white transition-colors">
                <td className="px-5 py-4 font-semibold text-on-surface">{job.title}</td>
                <td className="px-5 py-4 text-on-surface-variant">{job.department}</td>
                <td className="px-5 py-4 text-on-surface-variant">{job.location}</td>
                <td className="px-5 py-4">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface-light-gray text-xs font-medium text-on-surface">
                    {job.type}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={job.isActive ? 'Active' : 'Inactive'} />
                </td>
                <td className="px-5 py-4 text-xs text-on-surface-variant whitespace-nowrap">
                  {formatCareerDate(job.createdAt)}
                </td>
                <td className="px-5 py-4 text-right whitespace-nowrap space-x-2">
                  <button type="button" onClick={() => onEdit(job)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-dark-green text-surface-off-white hover:bg-on-surface transition-colors">
                    Edit
                  </button>
                  <button type="button" onClick={() => onDelete(job)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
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

export default JobsTable;

