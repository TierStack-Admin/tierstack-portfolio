import { Link } from 'react-router-dom';

const ServiceCard = ({ icon, title, description, tags = [], link = '#' }) => {
  return (
    <div className="bg-white rounded-2xl p-7 border border-on-surface/10 shadow-sm hover:shadow-md hover:border-accent-dark-green/30 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
      <div className="w-12 h-12 bg-secondary-fixed/50 rounded-xl flex items-center justify-center text-accent-dark-green mb-6">
        {icon}
      </div>

      <h3 className="text-xl font-display font-semibold text-on-surface mb-3">
        {title}
      </h3>

      <p className="text-sm text-on-surface-variant leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-surface-light-gray text-on-surface-variant text-xs font-medium rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-3 border-t border-outline-variant/20">
        <Link
          to={link}
          className="inline-flex items-center text-sm text-accent-dark-green font-semibold hover:text-on-surface transition-colors gap-1.5"
        >
          <span>Learn More</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
