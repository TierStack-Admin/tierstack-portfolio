import { useState, useEffect } from 'react';
import useAuth from '../../../hooks/useAuth';
import { fetchAdminOverviewData } from '../../../services/adminApi';
import OverviewStatsGrid from './OverviewStatsGrid';
import RecentActivityPanels from './RecentActivityPanels';

const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-36 bg-white rounded-2xl border border-outline-variant/20" />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="h-64 bg-white rounded-2xl border border-outline-variant/20" />
      <div className="h-64 bg-white rounded-2xl border border-outline-variant/20" />
    </div>
  </div>
);

const AdminDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState({
    projects: [],
    jobs: [],
    applications: [],
    serviceRequests: [],
    inquiries: [],
    blogPosts: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchAdminOverviewData()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load dashboard metrics.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError('');
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold text-on-surface">
          Welcome back, {user?.name || 'Admin'}
        </h2>
        <p className="text-sm text-on-surface-variant mt-1">
          Live operational snapshot across portfolio, hiring, and client requests.
        </p>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-red-700 font-medium">{error}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <OverviewStatsGrid data={data} />
          <RecentActivityPanels
            serviceRequests={data.serviceRequests}
            inquiries={data.inquiries}
          />
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
