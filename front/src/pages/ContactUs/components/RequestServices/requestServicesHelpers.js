export const initialFormData = {
  fullName: '',
  workEmail: '',
  companyName: '',
  phoneNumber: '',
  role: '',
  projectType: 'Web Application Development',
  timeline: '1 - 3 Months',
  budgetRange: '$25k - $50k',
  projectSummary: '',
  servicesNeeded: ['Frontend Engineering', 'API Integration'],
  targetPlatforms: ['Web / Desktop'],
  architecturePreference: 'Greenfield (Build from scratch)',
  specsUrl: '',
  repositoryUrl: '',
  fileName: '',
  attachmentFile: null,
  additionalNotes: '',
  preferredContactMethod: 'email',
  requiresNda: false,
};

const isValidHttpUrl = (value) => {
  if (!value || !value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateWizardStep = (step, formData) => {
  if (step === 1) {
    if (!formData.fullName.trim() || !formData.workEmail.trim()) {
      return 'Please enter both your full name and work email.';
    }
    if (!/\S+@\S+\.\S+/.test(formData.workEmail)) {
      return 'Please provide a valid email address.';
    }
  }
  if (step === 2 && !formData.projectType) {
    return 'Please select a project type.';
  }
  if (step === 4) {
    if (!isValidHttpUrl(formData.specsUrl)) {
      return 'Product Specs URL must start with http:// or https://.';
    }
    if (!isValidHttpUrl(formData.repositoryUrl)) {
      return 'Repository URL must start with http:// or https://.';
    }
  }
  return '';
};

const SCALAR_FIELDS = [
  'fullName', 'workEmail', 'companyName', 'phoneNumber', 'role',
  'projectType', 'timeline', 'budgetRange', 'projectSummary',
  'architecturePreference', 'specsUrl', 'repositoryUrl',
  'additionalNotes', 'preferredContactMethod',
];

export const buildServiceRequestFormData = (formData) => {
  const payload = new FormData();
  for (const key of SCALAR_FIELDS) {
    payload.append(key, formData[key] || '');
  }
  payload.append('servicesNeeded', JSON.stringify(formData.servicesNeeded));
  payload.append('targetPlatforms', JSON.stringify(formData.targetPlatforms));
  payload.append('requiresNda', String(Boolean(formData.requiresNda)));
  if (formData.attachmentFile) {
    payload.append('attachment', formData.attachmentFile);
  }
  return payload;
};

