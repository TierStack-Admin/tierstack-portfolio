import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg', '.webp'];

const Step4Attachments = ({ formData, onChange, onFileSelect, onClearAttachment }) => {
  const [fileError, setFileError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.includes('.') ? `.${file.name.split('.').pop().toLowerCase()}` : '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError('Invalid file type. Allowed: PDF, DOC, DOCX, PNG, JPG, WEBP.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File exceeds the 10MB maximum limit.');
      e.target.value = '';
      return;
    }

    setFileError('');
    onFileSelect(file);
  };

  const handleRemove = () => {
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    onClearAttachment();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-xl font-display font-bold text-on-surface mb-1">
          Step 4: Attachments &amp; Links
        </h3>
        <p className="text-sm text-on-surface-variant">
          Share wireframes, PRDs, Figma designs, or repo links (optional).
        </p>
      </div>

      <div>
        <label htmlFor="req-specsUrl" className="block text-sm font-semibold text-on-surface mb-2">
          Product Specs / Figma / Notion URL
        </label>
        <input
          id="req-specsUrl"
          type="url"
          value={formData.specsUrl}
          onChange={(e) => onChange('specsUrl', e.target.value)}
          placeholder="https://figma.com/file/... or https://notion.so/..."
          className="w-full px-4 py-3 rounded-xl border border-outline-variant/50 focus:border-accent-dark-green focus:ring-2 focus:ring-accent-dark-green/20 outline-none text-on-surface bg-surface-off-white"
        />
      </div>

      <div>
        <label htmlFor="req-repositoryUrl" className="block text-sm font-semibold text-on-surface mb-2">
          Existing Code Repository URL (if applicable)
        </label>
        <input
          id="req-repositoryUrl"
          type="url"
          value={formData.repositoryUrl}
          onChange={(e) => onChange('repositoryUrl', e.target.value)}
          placeholder="https://github.com/organization/repo"
          className="w-full px-4 py-3 rounded-xl border border-outline-variant/50 focus:border-accent-dark-green focus:ring-2 focus:ring-accent-dark-green/20 outline-none text-on-surface bg-surface-off-white"
        />
      </div>

      <div>
        <label htmlFor="req-attachment" className="block text-sm font-semibold text-on-surface mb-2">
          Upload Architecture Diagram / RFP Document
        </label>
        <div className="border-2 border-dashed border-outline-variant/60 rounded-2xl p-8 text-center bg-surface-off-white hover:bg-surface-light-gray/50 transition cursor-pointer relative">
          <input
            id="req-attachment"
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="w-12 h-12 rounded-full bg-secondary-fixed/40 flex items-center justify-center mx-auto mb-3 text-accent-dark-green">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-on-surface">
            {formData.fileName ? (
              <span className="text-accent-dark-green">Selected: {formData.fileName}</span>
            ) : (
              'Drag & drop your file here, or click to browse'
            )}
          </p>
          <p className="text-xs text-on-surface-variant mt-1">
            PDF, DOC, DOCX, PNG, JPG, WEBP up to 10MB
          </p>
        </div>

        {formData.fileName && (
          <div className="mt-3 flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-light-gray border border-outline-variant/30 text-sm">
            <span className="truncate font-medium text-on-surface">{formData.fileName}</span>
            <button
              type="button"
              onClick={handleRemove}
              className="ml-4 text-xs font-semibold text-red-600 hover:text-red-700 flex-shrink-0"
            >
              Remove
            </button>
          </div>
        )}

        {fileError && (
          <p className="mt-2 text-xs font-medium text-red-600">{fileError}</p>
        )}
      </div>
    </motion.div>
  );
};

export default Step4Attachments;
