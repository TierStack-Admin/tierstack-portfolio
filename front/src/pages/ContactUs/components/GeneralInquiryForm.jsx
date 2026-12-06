import { useState } from 'react';
import api from '../../../utils/api';
import Button from '../../../components/common/Button';

const inputClasses =
  'w-full px-4 py-3.5 rounded-xl border border-outline-variant/50 focus:border-accent-dark-green focus:ring-2 focus:ring-accent-dark-green/20 outline-none text-on-surface transition bg-surface-off-white';

const INITIAL_STATE = { fullName: '', email: '', subject: '', message: '' };

const GeneralInquiryForm = () => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [status, setStatus] = useState({ submitting: false, submitted: false });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus({ submitting: true, submitted: false });

    try {
      await api.post('/contact/inquiries', formData);
      setStatus({ submitting: false, submitted: true });
      setFormData(INITIAL_STATE);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send your message. Please try again.');
      setStatus({ submitting: false, submitted: false });
    }
  };

  if (status.submitted) {
    return (
      <div className="py-12 text-center bg-[#eefaf3] rounded-2xl p-8 border border-secondary-fixed">
        <div className="w-16 h-16 bg-secondary-fixed text-accent-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-display font-bold text-accent-dark-green mb-2">Message Sent!</h3>
        <p className="text-on-surface-variant text-base max-w-md mx-auto mb-6">
          Thank you for reaching out. Our engineering solutions team will review your message and respond within 24 hours.
        </p>
        <Button variant="primary" onClick={() => setStatus({ submitting: false, submitted: false })}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-on-surface mb-2">Send Us a Direct Message</h2>
        <p className="text-on-surface-variant text-sm">
          Have questions about our technology offerings or partnership models? Drop us a line below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="inquiry-fullName" className="block text-sm font-semibold text-on-surface mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="inquiry-fullName"
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Alex Morgan"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="inquiry-email" className="block text-sm font-semibold text-on-surface mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="alex@company.com"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="inquiry-subject" className="block text-sm font-semibold text-on-surface mb-2">
            Subject
          </label>
          <input
            id="inquiry-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Inquiry regarding enterprise architecture"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="inquiry-message" className="block text-sm font-semibold text-on-surface mb-2">
            How can we help you? <span className="text-red-500">*</span>
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your organization and what you are looking to achieve..."
            className={`${inputClasses} resize-y`}
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto" disabled={status.submitting}>
          {status.submitting ? 'Sending...' : 'Send Message →'}
        </Button>
      </form>
    </div>
  );
};

export default GeneralInquiryForm;
