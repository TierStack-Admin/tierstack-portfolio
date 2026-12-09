import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api, { getAssetUrl } from '../../utils/api';
import CtaBanner from '../../components/common/CtaBanner';
import ProjectDetailHeader from './ProjectDetailHeader';

const ProjectDetailSkeleton = () => (
  <div className="bg-surface-off-white min-h-screen animate-pulse">
    <div className="h-72 bg-[#0b1a13]" />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
      <div className="h-72 bg-white rounded-2xl border border-on-surface/10" />
      <div className="h-5 w-full bg-surface-light-gray rounded" />
      <div className="h-5 w-5/6 bg-surface-light-gray rounded" />
    </div>
  </div>
);

const ProjectDetailContent = ({ slug }) => {
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get(`/portfolio/${slug}`)
      .then(({ data }) => {
        if (!active) return;
        setProject(data?.data || null);
        setNotFound(false);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        if (err.response?.status === 404) setNotFound(true);
        else setError('Unable to load project details. Please try again later.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <ProjectDetailSkeleton />;

  if (notFound || error || !project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-surface-off-white">
        <div className="max-w-lg w-full bg-white rounded-3xl border border-on-surface/10 p-10 text-center shadow-sm">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-fixed/40 text-accent-dark-green text-xs font-bold uppercase tracking-wider mb-4">
            {notFound ? '404 · Not Found' : 'Error'}
          </span>
          <h1 className="text-2xl font-display font-bold text-on-surface mb-2">
            {notFound ? 'Case Study Not Found' : 'Unable to Load Project'}
          </h1>
          <p className="text-sm text-on-surface-variant mb-7">
            {notFound ? 'This project does not exist or is no longer published.' : error}
          </p>
          <Link to="/services" className="inline-flex px-6 py-3 rounded-xl bg-accent-dark-green text-surface-off-white text-sm font-semibold hover:bg-on-surface transition-colors">
            ← Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const coverUrl = getAssetUrl(project.coverImage);
  const showCover = Boolean(coverUrl && !imageError);
  const paragraphs = String(project.description || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <div className="bg-surface-off-white min-h-screen">
      <ProjectDetailHeader project={project} hasCoverImage={showCover} />

      {showCover && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto px-4 sm:px-6 -mt-12 sm:-mt-20 relative z-20 mb-12"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-on-surface/10 bg-[#10241B] aspect-[16/10]">
            <img src={coverUrl} alt={project.title} onError={() => setImageError(true)} className="w-full h-full object-cover" />
          </div>
        </motion.div>
      )}

      <div className={`max-w-3xl mx-auto px-4 sm:px-6 ${showCover ? 'pt-2' : 'pt-12'} pb-12 space-y-10`}>
        {project.technologies?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-white border border-on-surface/10 text-sm font-medium text-on-surface">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-on-surface/10 p-6 sm:p-10 shadow-sm space-y-5">
          <h2 className="text-xl font-display font-bold text-on-surface">Project Overview</h2>
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-base sm:text-lg leading-8 text-on-surface/90 whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <section className="py-10 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CtaBanner
          headline="Want to build something similar?"
          subheadline="Share your architecture goals with our team and get a tailored technical proposal."
          buttonText="Start a Conversation"
          buttonAction={() => navigate('/contact?tab=request')}
          variant="dark"
        />
      </section>
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  return <ProjectDetailContent key={slug} slug={slug} />;
};

export default ProjectDetail;

