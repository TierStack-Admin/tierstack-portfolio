import { APPLICATION_STATUSES } from './careersConstants';

const ApplicationsToolbar = ({
  statusFilter,
  onStatusChange,
  jobFilter,
  onJobChange,
  jobs,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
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
        {APPLICATION_STATUSES.map((status) => (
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

      <div className="flex items-center gap-2.5">
        <label htmlFor="filter-job-select" className="text-xs font-bold uppercase tracking-wider text-on-surface-variant whitespace-nowrap">
          Role:
        </label>
        <select
          id="filter-job-select"
          value={jobFilter}
          onChange={(e) => onJobChange(e.target.value)}
          className="px-3 py-2 rounded-xl border border-outline-variant/50 bg-surface-off-white text-xs font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30 min-w-[200px]"
        >
          <option value="">All Jobs</option>
          {jobs.map((job) => (
            <option key={job._id} value={job._id}>
              {job.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ApplicationsToolbar;

