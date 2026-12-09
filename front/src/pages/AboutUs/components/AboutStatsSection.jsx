import Reveal from '../../../components/common/Reveal';
import StatCard from '../../../components/common/StatCard';

const AboutStatsSection = ({ stats = [] }) => (
  <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
      {stats.map((stat, index) => (
        <Reveal key={stat.id} delay={index * 0.06} className="h-full">
          <StatCard value={stat.value} label={stat.label} />
        </Reveal>
      ))}
    </div>
  </section>
);

export default AboutStatsSection;
