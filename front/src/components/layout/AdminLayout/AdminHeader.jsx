import useAuth from '../../../hooks/useAuth';

const AdminHeader = ({ title, onOpenSidebar }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-outline-variant/30 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-xl text-on-surface hover:bg-surface-light-gray transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg sm:text-xl font-display font-bold text-on-surface truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-on-surface leading-tight">
            {user?.name || 'Admin'}
          </p>
          <p className="text-xs text-on-surface-variant">{user?.email}</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-secondary-fixed/50 text-accent-dark-green font-display font-bold text-sm flex items-center justify-center border border-secondary-fixed">
          {(user?.name || user?.email || 'A').charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;

