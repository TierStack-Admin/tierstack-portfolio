const STATUS_STYLES = {
  New: 'bg-primary-container/25 text-on-surface border-primary-container/60',
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  'In Review': 'bg-sky-50 text-sky-800 border-sky-200',
  Reviewed: 'bg-sky-50 text-sky-800 border-sky-200',
  Contacted: 'bg-teal-50 text-teal-800 border-teal-200',
  Replied: 'bg-teal-50 text-teal-800 border-teal-200',
  Accepted: 'bg-secondary-fixed/50 text-accent-dark-green border-secondary-fixed',
  Published: 'bg-secondary-fixed/50 text-accent-dark-green border-secondary-fixed',
  Active: 'bg-secondary-fixed/50 text-accent-dark-green border-secondary-fixed',
  Closed: 'bg-surface-light-gray text-on-surface-variant border-outline-variant/40',
  Archived: 'bg-surface-light-gray text-on-surface-variant border-outline-variant/40',
  Draft: 'bg-surface-light-gray text-on-surface-variant border-outline-variant/40',
  Inactive: 'bg-surface-light-gray text-on-surface-variant border-outline-variant/40',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
};

const DEFAULT_STYLE = 'bg-surface-light-gray text-on-surface-variant border-outline-variant/40';

const StatusBadge = ({ status }) => {
  const classes = STATUS_STYLES[status] || DEFAULT_STYLE;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${classes}`}
    >
      {status || 'Unknown'}
    </span>
  );
};

export default StatusBadge;

