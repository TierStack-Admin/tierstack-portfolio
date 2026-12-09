import Reveal from '../../../components/common/Reveal';

const PERKS = [
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Cutting-Edge Stack',
    desc: 'Work with modern technologies—React, Node.js, AI/ML pipelines, and cloud-native architectures.',
  },
  {
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Remote-First Culture',
    desc: 'Work from anywhere in the world. We focus on engineering ownership and outcomes, not office hours.',
  },
  {
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    title: 'Continuous Growth',
    desc: 'Conference budgets, peer architecture reviews, and mentorship that accelerate your craft.',
  },
];

const WhyJoinSection = () => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
    <Reveal className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl font-display font-bold text-on-surface tracking-tight mb-3">
        Why Join <span className="text-accent-dark-green">TierStack</span>?
      </h2>
      <p className="text-on-surface-variant max-w-xl mx-auto text-sm sm:text-base">
        We invest in our people as much as our products.
      </p>
    </Reveal>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {PERKS.map((perk, index) => (
        <Reveal key={perk.title} delay={index * 0.07} className="h-full">
          <div className="bg-white rounded-2xl p-8 border border-on-surface/10 shadow-sm hover:shadow-md hover:border-accent-dark-green/30 hover:-translate-y-1 transition-all duration-300 text-center h-full">
            <div className="w-12 h-12 rounded-xl bg-secondary-fixed/40 flex items-center justify-center mx-auto mb-5 text-accent-dark-green">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={perk.icon} />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-on-surface text-lg mb-2">{perk.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{perk.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default WhyJoinSection;
