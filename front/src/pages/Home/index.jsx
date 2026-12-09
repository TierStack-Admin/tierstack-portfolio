import { useNavigate } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import TrustedBySection from './components/TrustedBySection';
import ServicesSummarySection from './components/ServicesSummarySection';
import StatsSection from './components/StatsSection';
import EngineeringProcessSection from './components/EngineeringProcessSection';
import CtaBanner from '../../components/common/CtaBanner';

const SERVICES = [
  {
    id: 'web-dev',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Web Application Development',
    description: 'High-performance, responsive web platforms built on modern frameworks to ensure security, speed, and seamless user experiences.',
    tags: ['React', 'Node.js', 'Next.js', 'TypeScript'],
    link: '/services',
  },
  {
    id: 'mobile-dev',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Mobile Native Apps',
    description: 'iOS and Android applications engineered for performance, offline reliability, and intuitive user engagement.',
    tags: ['iOS', 'Android', 'React Native', 'Flutter'],
    link: '/services',
  },
  {
    id: 'ai-integration',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: 'AI Integration',
    description: 'Custom machine learning pipelines and LLM integrations built to automate complex workflows and surface actionable insights.',
    tags: ['LLMs', 'Automation', 'Python', 'MLOps'],
    link: '/services',
  },
  {
    id: 'cloud-infra',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: 'Cloud Infrastructure',
    description: 'Resilient, scalable cloud architectures designed for zero-downtime deployments, security compliance, and high availability.',
    tags: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
    link: '/services',
  },
];

const STATS = [
  { id: 'delivered', value: '100+', label: 'Projects Delivered' },
  { id: 'clients', value: '50+', label: 'Enterprise Clients' },
  { id: 'countries', value: '10+', label: 'Countries Reached' },
];

const PROCESS_STEPS = [
  { stepNumber: '1', title: 'Discover', description: 'Deep dive into your business logic, technical constraints, and architecture goals.' },
  { stepNumber: '2', title: 'Design', description: 'Architecting scalable systems and crafting clear, accessible user interfaces.' },
  { stepNumber: '3', title: 'Develop', description: 'Iterative engineering with automated testing, security reviews, and CI/CD.' },
  { stepNumber: '4', title: 'Launch', description: 'Load verification, production cutover, and continuous telemetry monitoring.' },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-surface-off-white">
      <HeroSection
        onRequestService={() => navigate('/contact?tab=request')}
        onExploreServices={() => navigate('/services')}
      />
      <TrustedBySection />
      <ServicesSummarySection services={SERVICES} />
      <StatsSection stats={STATS} />
      <EngineeringProcessSection steps={PROCESS_STEPS} />

      <section className="pb-20 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CtaBanner
          headline="Have a project in mind? Let's build it together."
          subheadline="Schedule a consultation with our engineering team to discuss your next big leap."
          buttonText="Contact Us Today"
          buttonAction={() => navigate('/contact')}
          variant="dark"
        />
      </section>
    </div>
  );
};

export default Home;
