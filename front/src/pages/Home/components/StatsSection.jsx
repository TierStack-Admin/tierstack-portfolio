import Reveal from '../../../components/common/Reveal';
import StatCard from '../../../components/common/StatCard';

const StatsSection = ({ stats = [] }) => (
  <section className="py-16 bg-surface-light-gray/70 border-y border-on-surface/10 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
        {stats.map((stat, index) => (
          <Reveal key={stat.id} delay={index * 0.07} className="h-full">
            <StatCard value={stat.value} label={stat.label} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
