const ProcessStepCard = ({ stepNumber, title, description }) => (
  <div className="bg-white rounded-2xl p-7 border border-on-surface/10 shadow-sm hover:border-accent-dark-green/30 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center relative pt-11 mt-5 h-full">
    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 bg-accent-dark-green text-surface-off-white font-display font-bold text-lg rounded-full flex items-center justify-center shadow-sm border-4 border-surface-off-white tabular-nums">
      {stepNumber}
    </div>

    <h3 className="text-lg font-display font-semibold text-on-surface mb-2.5 mt-2">
      {title}
    </h3>

    <p className="text-sm text-on-surface-variant leading-relaxed">
      {description}
    </p>
  </div>
);

export default ProcessStepCard;
