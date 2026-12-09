import Reveal from '../../../components/common/Reveal';

const JobCardSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 md:p-8 border border-on-surface/10 shadow-sm animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="h-6 w-24 bg-surface-light-gray rounded-md" />
      <div className="h-5 w-20 bg-surface-light-gray rounded-md" />
    </div>
    <div className="h-7 w-3/4 bg-surface-light-gray rounded-md mb-4" />
    <div className="space-y-2 mb-8">
      <div className="h-4 w-1/2 bg-surface-light-gray rounded-md" />
      <div className="h-4 w-1/3 bg-surface-light-gray rounded-md" />
    </div>
    <div className="h-10 w-full bg-surface-light-gray rounded-lg" />
  </div>
);

const JobListCard = ({ job, onApply }) => (
  <article className="bg-white rounded-2xl p-6 md:p-7 border border-on-surface/10 shadow-sm hover:shadow-md hover:border-accent-dark-green/30 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
      <span className="px-3 py-1 bg-secondary-fixed/50 text-accent-dark-green text-xs font-bold uppercase tracking-wider rounded-lg">
        {job.department}
      </span>
      <span className="px-2.5 py-1 bg-surface-light-gray text-on-surface-variant text-xs font-semibold rounded-lg">
        {job.type}
      </span>
    </div>

    <h3 className="text-xl font-display font-semibold text-on-surface mb-2">{job.title}</h3>

    <div className="inline-flex items-center text-on-surface-variant text-xs font-medium mb-4 gap-1.5">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      <span>{job.location}</span>
    </div>

    <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
      {job.description}
    </p>

    <button
      type="button"
      onClick={() => onApply(job)}
      className="w-full py-2.5 rounded-xl border-2 border-accent-dark-green text-accent-dark-green text-sm font-semibold hover:bg-accent-dark-green hover:text-surface-off-white transition-colors mt-auto"
    >
      Apply Now
    </button>
  </article>
);

const JobListSection = ({ jobs, loading, error, onApply }) => {
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <JobCardSkeleton key={i} />)}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-center">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
          <p className="text-red-700 font-medium">{error}</p>
        </div>
      </section>
    );
  }

  if (!jobs.length) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-center">
        <div className="bg-white border border-on-surface/10 rounded-3xl p-12 shadow-sm">
          <h3 className="text-xl font-display font-semibold text-on-surface mb-2">No Open Positions</h3>
          <p className="text-on-surface-variant max-w-md mx-auto text-sm">
            We don&apos;t have open roles right now, but we&apos;re always looking for talent. Check back soon!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, index) => (
          <Reveal key={job._id} delay={Math.min(index * 0.05, 0.25)} className="h-full">
            <JobListCard job={job} onApply={onApply} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default JobListSection;
