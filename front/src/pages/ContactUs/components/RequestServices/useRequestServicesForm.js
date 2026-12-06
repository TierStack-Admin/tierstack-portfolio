import { useState } from 'react';
import api from '../../../../utils/api';
import {
  initialFormData,
  validateWizardStep,
  buildServiceRequestFormData,
} from './requestServicesHelpers';

export const useRequestServicesForm = (totalSteps = 5) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [stepError, setStepError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [status, setStatus] = useState({ submitting: false, submitted: false });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setStepError('');
    setSubmitError('');
  };

  const handleToggleArray = (field, item) => {
    setFormData((prev) => {
      const list = prev[field] || [];
      const updated = list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
      return { ...prev, [field]: updated };
    });
  };

  const handleFileSelect = (file) => {
    setFormData((prev) => ({ ...prev, attachmentFile: file, fileName: file.name }));
    setStepError('');
    setSubmitError('');
  };

  const clearAttachment = () => {
    setFormData((prev) => ({ ...prev, attachmentFile: null, fileName: '' }));
  };

  const validateStep = () => {
    const errorMsg = validateWizardStep(currentStep, formData);
    setStepError(errorMsg);
    return !errorMsg;
  };

  const nextStep = () => {
    if (validateStep() && currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStepError('');
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const goToStep = (stepNumber) => {
    if (stepNumber < currentStep || validateStep()) {
      setCurrentStep(stepNumber);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setSubmitError('');
    setStatus({ submitting: true, submitted: false });

    try {
      const payload = buildServiceRequestFormData(formData);
      await api.post('/contact/service-requests', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setStatus({ submitting: false, submitted: true });
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || 'Failed to submit service request. Please try again.'
      );
      setStatus({ submitting: false, submitted: false });
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setStepError('');
    setSubmitError('');
    setStatus({ submitting: false, submitted: false });
    setFormData(initialFormData);
  };

  return {
    currentStep, totalSteps, formData, stepError, submitError, status,
    handleChange, handleToggleArray, handleFileSelect, clearAttachment,
    nextStep, prevStep, goToStep, handleSubmit, resetForm,
  };
};
