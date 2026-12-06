import mongoose from 'mongoose';

const generalInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Replied', 'Archived'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

const serviceRequestSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    workEmail: {
      type: String,
      required: [true, 'Work email is required'],
      lowercase: true,
      trim: true,
    },
    companyName: { type: String, trim: true, default: '' },
    phoneNumber: { type: String, trim: true, default: '' },
    role: { type: String, trim: true, default: '' },
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      trim: true,
    },
    timeline: { type: String, trim: true, default: '' },
    budgetRange: { type: String, trim: true, default: '' },
    projectSummary: { type: String, trim: true, default: '' },
    servicesNeeded: [{ type: String, trim: true }],
    targetPlatforms: [{ type: String, trim: true }],
    architecturePreference: { type: String, trim: true, default: '' },
    specsUrl: { type: String, trim: true, default: '' },
    repositoryUrl: { type: String, trim: true, default: '' },
    attachmentUrl: { type: String, default: '' },
    attachmentName: { type: String, default: '' },
    additionalNotes: { type: String, trim: true, default: '' },
    preferredContactMethod: {
      type: String,
      enum: ['email', 'phone', 'video'],
      default: 'email',
    },
    requiresNda: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Contacted', 'Closed'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

export const GeneralInquiry = mongoose.model('GeneralInquiry', generalInquirySchema);
export const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema);

