import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const ROUTE_TITLES = {
  '/admin/dashboard': 'Overview',
  '/admin/requests': 'Requests & Inquiries',
  '/admin/portfolio': 'Portfolio Management',
  '/admin/careers': 'Careers & Applications',
  '/admin/blog': 'Blog Management',
};

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const pageTitle = ROUTE_TITLES[pathname] || 'Admin Portal';

  return (
    <div className="min-h-screen flex bg-surface-off-white text-on-surface font-sans">
      <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader title={pageTitle} onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

