import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = ({ onToggleDrawer, links = [] }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLinkActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const isContactActive = location.pathname.startsWith('/contact');

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md text-on-surface border-b transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 border-on-surface/10 shadow-sm'
          : 'bg-white/90 border-outline-variant/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img src="/logo.png" alt="TierStack Logo" className="h-10 w-auto" />
            <span className="font-display font-black text-2xl tracking-tight hidden sm:block uppercase">
              <span className="text-[#7ec29a]">TIER</span>
              <span className="text-primary-container">STACK</span>
            </span>
          </Link>

          <nav className="hidden md:flex space-x-8 items-center">
            {links.map((link) => {
              const active = isLinkActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-2 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? 'text-accent-dark-green font-bold'
                      : 'text-on-surface-variant hover:text-accent-dark-green'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="navbar-active-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-dark-green rounded-full"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all ${
                isContactActive
                  ? 'bg-accent-dark-green text-surface-off-white ring-2 ring-primary-container ring-offset-2'
                  : 'bg-primary-container text-on-surface hover:brightness-95 shadow-sm'
              }`}
            >
              Contact Us
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-on-surface hover:bg-surface-light-gray focus:outline-none focus:ring-2 focus:ring-accent-dark-green/30"
            aria-label="Open navigation menu"
            onClick={onToggleDrawer}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
