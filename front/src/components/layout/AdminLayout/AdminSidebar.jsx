import { NavLink, Link, useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';

const NAV_ITEMS = [
  {
    label: 'Overview',
    to: '/admin/dashboard',
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
  },
  {
    label: 'Requests & Inquiries',
    to: '/admin/requests',
    icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4',
  },
  {
    label: 'Portfolio',
    to: '/admin/portfolio',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
  },
  {
    label: 'Careers',
    to: '/admin/careers',
    icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    label: 'Blog',
    to: '/admin/blog',
    icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z',
  },
];

const SidebarContent = ({ onNavigate, onLogout }) => (
  <div className="flex flex-col h-full bg-accent-dark-green text-surface-off-white">
    <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10">
      <div className="w-9 h-9 rounded-xl bg-secondary-fixed/20 flex items-center justify-center">
        <img src="/logo.png" alt="TierStack" className="w-6 h-6 object-contain" />
      </div>
      <div>
        <span className="font-display font-bold text-base tracking-tight block leading-none">
          TierStack Admin
        </span>
        <span className="text-[11px] text-secondary-fixed/80 font-medium">Control Center</span>
      </div>
    </div>

    <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? 'bg-primary-container text-on-surface font-semibold shadow-sm'
                : 'text-surface-light-gray/85 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
          </svg>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>

    <div className="p-3 border-t border-white/10 space-y-1.5">
      <Link
        to="/"
        onClick={onNavigate}
        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-surface-light-gray/85 hover:bg-white/10 hover:text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
        <span>View Live Site</span>
      </Link>
      <button
        type="button"
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-200 hover:bg-red-500/20 hover:text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>Sign Out</span>
      </button>
    </div>
  </div>
);

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/admin/login');
  };

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:flex-shrink-0 border-r border-outline-variant/20">
        <div className="sticky top-0 h-screen">
          <SidebarContent onNavigate={() => {}} onLogout={handleLogout} />
        </div>
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-on-surface/50 backdrop-blur-sm" onClick={onClose} />
          <div className="relative w-64 max-w-[80vw] h-full shadow-2xl z-10">
            <SidebarContent onNavigate={onClose} onLogout={handleLogout} />
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;

