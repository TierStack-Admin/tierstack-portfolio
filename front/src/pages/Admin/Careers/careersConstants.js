export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];
export const APPLICATION_STATUSES = ['Pending', 'Reviewed', 'Accepted', 'Rejected'];

export const formatCareerDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

