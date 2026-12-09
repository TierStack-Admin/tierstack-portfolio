import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '../../../utils/api';

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getAssetUrl(project.coverImage);
  const detailPath = `/services/${project.slug}`;

  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-on-surface/10 shadow-sm hover:shadow-lg hover:border-accent-dark-green/30 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      <Link
        to={detailPath}
        className="block relative aspect-[16/10] bg-gradient-to-br from-[#0b1a13] via-[#12281e] to-[#254236] overflow-hidden"
      >
        {imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt={project.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-secondary-fixed/70 px-6 text-center">
            <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs font-medium tracking-wider uppercase text-surface-light-gray/75 line-clamp-1">
              {project.title || 'Project Preview'}
            </span>
          </div>
        )}
        {project.isFeatured && (
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-primary-container text-on-surface text-xs font-bold rounded-lg shadow-sm">
            Featured
          </span>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
          {project.client || 'Internal Project'}
        </span>
        <Link to={detailPath}>
          <h3 className="text-lg font-display font-semibold text-on-surface group-hover:text-accent-dark-green transition-colors mb-2">
            {project.title}
          </h3>
        </Link>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
          {project.summary}
        </p>

        {project.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="px-2.5 py-0.5 bg-surface-light-gray text-on-surface-variant text-xs font-medium rounded-md">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 mt-auto pt-3 border-t border-outline-variant/20">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-accent-dark-green text-xs font-semibold hover:text-on-surface transition-colors gap-1">
                <span>Live</span>
                <span>↗</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-on-surface-variant text-xs font-medium hover:text-on-surface transition-colors gap-1">
                <span>Source</span>
                <span>↗</span>
              </a>
            )}
          </div>
          <Link to={detailPath} className="inline-flex items-center gap-1 text-xs font-bold text-accent-dark-green hover:text-on-surface transition-colors ml-auto">
            <span>Case Study</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
