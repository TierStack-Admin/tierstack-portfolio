import Reveal from '../../../components/common/Reveal';
import ProjectCard from './ProjectCard';

const ProjectCardSkeleton = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-on-surface/10 shadow-sm animate-pulse">
    <div className="aspect-[16/10] bg-surface-light-gray" />
    <div className="p-6 space-y-3">
      <div className="h-4 w-1/4 bg-surface-light-gray rounded" />
      <div className="h-6 w-3/4 bg-surface-light-gray rounded" />
      <div className="h-4 w-full bg-surface-light-gray rounded" />
    </div>
  </div>
);

const ProjectGridSection = ({ projects, loading, error }) => {
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => <ProjectCardSkeleton key={i} />)}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
          <p className="text-red-700 font-medium">{error}</p>
        </div>
      </section>
    );
  }

  if (!projects.length) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white border border-on-surface/10 rounded-3xl p-12 shadow-sm">
          <h3 className="text-xl font-display font-semibold text-on-surface mb-2">Portfolio Coming Soon</h3>
          <p className="text-on-surface-variant max-w-md mx-auto text-sm">
            We&apos;re curating our latest case studies. Check back soon for detailed project showcases.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Reveal key={project._id || project.slug} delay={Math.min(index * 0.05, 0.25)} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ProjectGridSection;
