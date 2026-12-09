import Reveal from '../../../components/common/Reveal';
import ProcessStepCard from '../../../components/common/ProcessStepCard';

const EngineeringProcessSection = ({ steps = [] }) => (
  <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <Reveal className="max-w-3xl mx-auto text-center mb-14">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-on-surface mb-4 tracking-tight">
        Our Engineering Process
      </h2>
      <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
        A disciplined, transparent delivery framework engineered for rapid deployment and maximum reliability.
      </p>
    </Reveal>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((step, index) => (
        <Reveal key={step.stepNumber} delay={index * 0.07} className="h-full">
          <ProcessStepCard
            stepNumber={step.stepNumber}
            title={step.title}
            description={step.description}
          />
        </Reveal>
      ))}
    </div>
  </section>
);

export default EngineeringProcessSection;
