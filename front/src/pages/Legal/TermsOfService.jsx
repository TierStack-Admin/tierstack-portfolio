import LegalPageLayout from './LegalPageLayout';

const SECTIONS = [
  {
    heading: '1. Website Usage',
    body: 'By accessing the TierStack website, you agree to use our public pages, portfolio showcase, blog, and submission forms solely for lawful business, recruiting, and informational purposes. Automated scraping, abuse of upload endpoints, or attempts to bypass rate limits are prohibited.',
  },
  {
    heading: '2. Proposals & Non-Disclosure Agreements',
    body: 'Submitting a Service Request initiates a scoping conversation and does not form a binding engineering contract until a formal Statement of Work (SOW) and Master Services Agreement (MSA) are executed. Mutual NDAs requested during intake are honored prior to technical discovery.',
  },
  {
    heading: '3. Intellectual Property',
    body: 'All TierStack branding, visual assets, original engineering articles, and software codebases displayed on this site remain the intellectual property of TierStack Global unless explicitly governed by a separate client agreement or open-source license.',
  },
  {
    heading: '4. Limitation of Liability',
    body: 'Content published on our website and Engineering Journal is provided for general informational purposes. TierStack Global is not liable for indirect or consequential damages arising from reliance on public articles or temporary service interruptions.',
  },
  {
    heading: '5. Contact',
    body: 'Questions regarding these terms may be directed to tierstack.software.house@gmail.com.',
  },
];

const TermsOfService = () => (
  <LegalPageLayout
    eyebrow="Legal & Compliance"
    title="Terms of Service"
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

export default TermsOfService;

