import { Link } from 'react-router-dom';

const AdminPlaceholderPage = ({ title, description }) => {
  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm p-8 sm:p-12 text-center max-w-2xl mx-auto mt-6">
      <div className="w-14 h-14 rounded-2xl bg-secondary-fixed/30 text-accent-dark-green flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h2 className="text-2xl font-display font-bold text-on-surface mb-2">{title}</h2>
      <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
        {description || 'This administration module is scheduled for the next release. Use the Overview or Requests & Inquiries inbox to manage active submissions.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/admin/dashboard"
          className="px-5 py-2.5 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors"
        >
          Back to Overview
        </Link>
        <Link
          to="/admin/requests"
          className="px-5 py-2.5 rounded-xl border border-outline-variant/60 text-on-surface text-sm font-medium hover:bg-surface-light-gray transition-colors"
        >
          Open Requests Inbox
        </Link>
      </div>
    </div>
  );
};

export default AdminPlaceholderPage;

