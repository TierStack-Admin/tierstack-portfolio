import { motion } from 'framer-motion';

const TABS = [
  { id: 'general', label: 'General Inquiry' },
  { id: 'request', label: 'Request Services' },
];

const TabSwitcher = ({ activeTab, onTabChange }) => (
  <div className="flex justify-center mb-10">
    <div className="bg-[#dcf3e7] p-1.5 rounded-2xl flex max-w-md w-full border border-on-surface/10">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`relative flex-1 py-2.5 px-5 rounded-xl font-display font-semibold text-sm transition-colors ${
              isActive ? 'text-accent-dark-green' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="contactActiveTab"
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-white rounded-xl shadow-sm"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export default TabSwitcher;
