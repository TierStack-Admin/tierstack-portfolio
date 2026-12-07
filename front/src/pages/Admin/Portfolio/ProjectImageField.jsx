import { MAX_IMAGE_SIZE, ALLOWED_IMAGE_EXTS } from './projectFormHelpers';

const ProjectImageField = ({ previewUrl, isEdit, onSelectFile, onError }) => {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.includes('.')
      ? `.${file.name.split('.').pop().toLowerCase()}`
      : '';

    if (!ALLOWED_IMAGE_EXTS.includes(ext)) {
      onError('Invalid image format. Allowed: PNG, JPG, JPEG, WEBP.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      onError('Cover image exceeds the 10MB maximum size.');
      e.target.value = '';
      return;
    }

    onError('');
    onSelectFile(file);
  };

  return (
    <div>
      <label htmlFor="proj-coverImage" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
        Cover Image {!isEdit && <span className="text-red-500">*</span>}
      </label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Project cover preview"
            className="w-28 h-20 object-cover rounded-xl border border-outline-variant/40 bg-surface-light-gray flex-shrink-0"
          />
        )}
        <div className="flex-1 w-full">
          <input
            id="proj-coverImage"
            type="file"
            accept=".png,.jpg,.jpeg,.webp"
            required={!isEdit && !previewUrl}
            onChange={handleFileChange}
            className="w-full text-sm text-on-surface-variant file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-secondary-fixed/40 file:text-accent-dark-green file:font-semibold hover:file:bg-secondary-fixed/60 file:cursor-pointer cursor-pointer"
          />
          <p className="text-xs text-on-surface-variant mt-1">
            PNG, JPG, JPEG, or WEBP up to 10MB{isEdit ? ' (leave empty to keep existing cover)' : ''}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectImageField;

