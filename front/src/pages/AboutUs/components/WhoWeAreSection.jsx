import Reveal from '../../../components/common/Reveal';

const WhoWeAreSection = () => (
  <section className="py-16 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <Reveal>
      <div className="flex items-center space-x-3 mb-4">
        <span className="w-8 h-1 bg-accent-dark-green rounded-full" />
        <span className="text-xs font-bold tracking-widest text-accent-dark-green uppercase">
          Who We Are
        </span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-on-surface tracking-tight mb-7">
        Architects of the Digital Future
      </h2>

      <div className="space-y-5 text-base sm:text-lg text-on-surface-variant font-sans leading-relaxed max-w-prose">
        <p>
          Founded on the principles of precision engineering and modern professionalism, TierStack emerged from a need for reliable, high-performance software architecture. We are a collective of systems thinkers dedicated to translating complex business challenges into elegant, scalable solutions.
        </p>
        <p>
          Our expertise lies in bridging legacy infrastructure with modern cloud-native architecture, ensuring our partners remain agile and dependable in an evolving digital landscape.
        </p>
      </div>
    </Reveal>
  </section>
);

export default WhoWeAreSection;
