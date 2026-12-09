import { Link } from 'react-router-dom';

const FooterColumn = ({ title, links }) => (
  <div>
    <h4 className="text-primary-container font-bold text-xs tracking-widest uppercase mb-4">
      {title}
    </h4>
    <ul className="space-y-3 text-sm text-surface-light-gray/85">
      {links.map((link) => (
        <li key={link.path}>
          <Link to={link.path} className="hover:text-white transition-colors">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = ({
  companyLinks = [],
  serviceLinks = [],
  legalLinks = [],
  contactInfo = {},
}) => {
  const email = contactInfo.email || 'tierstack.software.house@gmail.com';
  const phone = contactInfo.phone || '+1 (555) 123-4567';

  return (
    <footer className="bg-accent-dark-green text-surface-off-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="sm:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <div className="bg-surface-off-white p-2 rounded-lg inline-flex items-center justify-center">
                <img src="/logo.png" alt="TierStack Logo" className="h-8 w-auto" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight uppercase">
                <span className="text-[#7ec29a]">TIER</span>
                <span className="text-primary-container">STACK</span>
              </span>
            </Link>
            <p className="text-surface-light-gray/80 text-sm leading-relaxed max-w-sm">
              Engineering resilient digital infrastructure, enterprise software, and scalable cloud systems.
            </p>
          </div>

          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Legal" links={legalLinks} />

          <div>
            <h4 className="text-primary-container font-bold text-xs tracking-widest uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-surface-light-gray/85">
              <li>
                <a href={`mailto:${email}`} className="hover:text-white transition-colors break-all">
                  {email}
                </a>
              </li>
              <li>
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-surface-light-gray/75">
          <p>&copy; {new Date().getFullYear()} TierStack Global. All rights reserved.</p>
          <p className="font-medium text-surface-light-gray/60">Enterprise Software Engineering</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
