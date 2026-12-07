const CareersHeader = ({
  activeTab,
  jobsCount,
  pendingCount,
  onSelectJobs,
  onSelectApplications,
  onPostJob,
}) => (
  <div className="bg-white rounded-2xl border border-outline-variant/30 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div className="inline-flex bg-surface-light-gray p-1 rounded-xl border border-outline-variant/20 self-start">
      <button
        type="button"
        onClick={onSelectJobs}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
          activeTab === 'jobs'
            ? 'bg-white text-accent-dark-green shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        Jobs ({jobsCount})
      </button>
      <button
        type="button"
        onClick={onSelectApplications}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all inline-flex items-center gap-2 ${
          activeTab === 'applications'
            ? 'bg-white text-accent-dark-green shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span>Applications</span>
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            pendingCount > 0
              ? 'bg-primary-container text-on-surface'
              : 'bg-surface-off-white text-on-surface-variant'
          }`}
        >
          {pendingCount} Pending
        </span>
      </button>
    </div>

    {activeTab === 'jobs' && (
      <button
        type="button"
        onClick={onPostJob}
        className="px-5 py-2.5 rounded-xl bg-primary-container text-on-surface text-sm font-bold hover:brightness-95 transition-all shadow-sm self-start sm:self-auto"
      >
        + Post Job
      </button>
    )}
  </div>
);

export default CareersHeader;

