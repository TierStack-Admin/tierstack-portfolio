import Reveal from '../../../components/common/Reveal';
import ServiceCard from '../../../components/common/ServiceCard';

const ServicesSummarySection = ({ services = [] }) => (
  <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <Reveal className="max-w-3xl mx-auto text-center mb-14">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-on-surface mb-4 tracking-tight">
        Technology Solutions Built Around Your Business
      </h2>
      <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
        We don&apos;t just write code; we engineer scalable systems tailored to solve your specific operational challenges.
      </p>
    </Reveal>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, index) => (
        <Reveal key={service.id} delay={index * 0.06} className="h-full">
          <ServiceCard
            icon={service.icon}
            title={service.title}
            description={service.description}
            tags={service.tags}
            link={service.link}
          />
        </Reveal>
      ))}
    </div>
  </section>
);

export default ServicesSummarySection;
