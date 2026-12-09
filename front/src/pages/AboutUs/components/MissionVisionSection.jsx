import Reveal from '../../../components/common/Reveal';

const MissionVisionSection = ({ pillars = [] }) => (
  <section className="py-16 md:py-20 bg-[#0b1a13] text-surface-off-white border-y border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {pillars.map((pillar, index) => (
          <Reveal key={pillar.title} delay={index * 0.08} className="h-full">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-10 h-full hover:border-secondary-fixed/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                {pillar.icon}
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-surface-light-gray/85 text-base leading-relaxed">
                {pillar.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default MissionVisionSection;
