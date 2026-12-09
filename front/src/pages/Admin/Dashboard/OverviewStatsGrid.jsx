import { Link } from 'react-router-dom';

const OverviewStatsGrid = ({ data }) => {
  const { projects, jobs, applications, serviceRequests, inquiries, blogPosts = [] } = data;

  const cards = [
    {
      title: 'Portfolio Projects',
      value: projects.length,
      sublabel: `${projects.filter((p) => p.isPublished).length} published`,
      to: '/admin/portfolio',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    },
    {
      title: 'Open Positions',
      value: jobs.length,
      sublabel: `${jobs.filter((j) => j.isActive).length} active`,
      to: '/admin/careers',
      icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    },
    {
      title: 'Job Applications',
      value: applications.length,
      sublabel: `${applications.filter((a) => a.status === 'Pending').length} pending`,
      to: '/admin/careers?tab=applications',
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    },
    {
      title: 'Service Requests',
      value: serviceRequests.length,
      sublabel: `${serviceRequests.filter((r) => r.status === 'New').length} new`,
      to: '/admin/requests?tab=requests',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'General Inquiries',
      value: inquiries.length,
      sublabel: `${inquiries.filter((i) => i.status === 'New').length} new`,
      to: '/admin/requests?tab=inquiries',
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    },
    {
      title: 'Blog Posts',
      value: blogPosts.length,
      sublabel: `${blogPosts.filter((b) => b.isPublished).length} published`,
      to: '/admin/blog',
      icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card) => (
        <Link
          key={card.title}
          to={card.to}
          className="bg-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-accent-dark-green/40 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-fixed/30 flex items-center justify-center text-accent-dark-green group-hover:bg-accent-dark-green group-hover:text-surface-off-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
              </svg>
            </div>
            <span className="text-xs font-semibold text-accent-dark-green opacity-0 group-hover:opacity-100 transition-opacity">
              Open →
            </span>
          </div>
          <p className="text-2xl font-display font-bold text-on-surface tabular-nums">{card.value}</p>
          <p className="text-sm font-semibold text-on-surface mt-0.5">{card.title}</p>
          <p className="text-xs text-on-surface-variant mt-1">{card.sublabel}</p>
        </Link>
      ))}
    </div>
  );
};

export default OverviewStatsGrid;
