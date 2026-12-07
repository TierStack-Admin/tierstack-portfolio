export const SERVICE_REQUEST_STATUSES = ['New', 'In Review', 'Contacted', 'Closed'];
export const INQUIRY_STATUSES = ['New', 'In Review', 'Replied', 'Archived'];

export const formatAdminDate = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

