import LegalPageLayout from './LegalPageLayout';

const SECTIONS = [
  {
    heading: '1. Information We Collect',
    body: 'We collect information you voluntarily submit through our website, including contact details and messages sent via General Inquiries, project specifications and optional architecture attachments submitted via Request Services, and candidate details, cover letters, and resumes (PDF/DOC/DOCX) submitted through our Careers portal.',
  },
  {
    heading: '2. How We Use Your Data',
    body: 'Submitted data is used strictly to evaluate project proposals, respond to business inquiries, review job applications, and coordinate engineering consultations. We never sell, rent, or distribute your personal or proprietary project data to third-party marketers.',
  },
  {
    heading: '3. Security & Confidentiality',
    body: 'All submissions are transmitted over HTTPS and stored with restricted administrative access. Mutual Non-Disclosure Agreements (NDAs) are executed prior to deep codebase reviews or confidential architectural engagements when requested.',
  },
  {
    heading: '4. Data Retention & Removal',
    body: 'We retain inquiry records, project briefs, and candidate applications only for as long as necessary to fulfill business or recruiting purposes. You may request access to, correction of, or permanent deletion of your submitted records and uploaded files at any time.',
  },
  {
    heading: '5. Contact Us',
    body: 'For privacy inquiries or data deletion requests, contact our team directly at tierstack.software.house@gmail.com.',
  },
];

const PrivacyPolicy = () => (
  <LegalPageLayout
    eyebrow="Legal & Compliance"
    title="Privacy Policy"
    lastUpdated="December 2026"
  >
    {SECTIONS.map((section) => (
      <section key={section.heading} className="space-y-2">
        <h2 className="text-lg sm:text-xl font-display font-bold text-on-surface">
          {section.heading}
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant leading-7">
          {section.body}
        </p>
      </section>
    ))}
  </LegalPageLayout>
);

export default PrivacyPolicy;

