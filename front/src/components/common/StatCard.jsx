const StatCard = ({ value, label }) => (
  <div className="bg-white rounded-2xl p-8 border border-on-surface/10 shadow-sm flex flex-col items-center justify-center text-center h-full">
    <div className="text-4xl md:text-5xl font-display font-bold text-accent-dark-green tabular-nums mb-2">
      {value}
    </div>
    <div className="text-xs font-bold tracking-widest text-on-surface-variant uppercase">
      {label}
    </div>
  </div>
);

export default StatCard;
