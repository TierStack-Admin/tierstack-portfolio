import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const NavDrawer = ({ isOpen, onClose, links = [] }) => {
  const location = useLocation();

  const isLinkActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const isContactActive = location.pathname.startsWith('/contact');

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-on-surface/50 backdrop-blur-sm z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-surface-off-white z-50 shadow-2xl flex flex-col"
          >
            <div className="p-4 flex items-center justify-between border-b border-outline-variant/20">
              <span className="font-display font-bold text-sm uppercase tracking-wider text-on-surface-variant">
                Menu
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-on-surface rounded-xl hover:bg-surface-light-gray transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
              {links.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={onClose}
                    className={`block px-4 py-3 text-base rounded-xl transition-colors ${
                      active
                        ? 'bg-secondary-fixed/50 text-accent-dark-green font-bold border-l-4 border-accent-dark-green'
                        : 'text-on-surface hover:text-accent-dark-green hover:bg-surface-light-gray font-medium'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-outline-variant/20">
              <Link
                to="/contact"
                onClick={onClose}
                className={`block w-full text-center py-3 text-sm font-semibold rounded-xl transition-all ${
                  isContactActive
                    ? 'bg-accent-dark-green text-surface-off-white shadow-md'
                    : 'bg-primary-container text-on-surface hover:brightness-95'
                }`}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NavDrawer;
