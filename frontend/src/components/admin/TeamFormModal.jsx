import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import ImageUpload from '../common/ImageUpload';
import { isRequired, validateForm } from '../../utils/validators';

const INITIAL_VALUES = {
  Name: '',
  Designation: '',
  SubText: '',
  Base64Image: '',
  ImageFileName: '',
  ExistingImagePath: '',
  previewDataUrl: '',
};

export default function TeamFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  submitting = false,
}) {
  const isEdit = Boolean(initialData?.Id);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setValues({
        Name: initialData.Name || '',
        Designation: initialData.Designation || '',
        SubText: initialData.SubText || '',
        Base64Image: '',
        ImageFileName: '',
        ExistingImagePath:
          initialData.ImagePath || initialData.ExistingImagePath || '',
        previewDataUrl: '',
      });
    } else {
      setValues(INITIAL_VALUES);
    }
    setErrors({});
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = ({ dataUrl, base64, fileName }) => {
    setValues((prev) => ({
      ...prev,
      Base64Image: base64,
      ImageFileName: fileName,
      previewDataUrl: dataUrl,
    }));
  };

  const handleClearImage = () => {
    setValues((prev) => ({
      ...prev,
      Base64Image: '',
      ImageFileName: '',
      ExistingImagePath: '',
      previewDataUrl: '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateForm(values, {
      Name: (val) => (!isRequired(val) ? 'Team member name is required.' : ''),
      Designation: (val) => (!isRequired(val) ? 'Designation is required.' : ''),
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...(isEdit ? { Id: initialData.Id } : {}),
      Name: values.Name.trim(),
      Designation: values.Designation.trim(),
      SubText: values.SubText.trim(),
      Base64Image: values.Base64Image,
      ImageFileName: values.ImageFileName,
      ExistingImagePath: values.ExistingImagePath,
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={submitting ? undefined : onClose}
      title={isEdit ? 'Edit Team Member' : 'Add Team Member'}
      subtitle="Manage barista, kitchen, and hospitality team profiles."
      footer={
        <div className="ui-dialog-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="team-form"
            className="admin-btn admin-btn--primary"
            disabled={submitting}
          >
            {submitting
              ? isEdit
                ? 'Saving...'
                : 'Adding...'
              : isEdit
              ? 'Save Changes'
              : 'Add Team Member'}
          </button>
        </div>
      }
    >
      <form id="team-form" className="admin-form" onSubmit={handleSubmit} noValidate>
        <div className="admin-form__row">
          <div className="form-field">
            <label htmlFor="team-name">
              Full Name<span className="form-field__required">*</span>
            </label>
            <input
              id="team-name"
              name="Name"
              type="text"
              className={`form-control ${errors.Name ? 'form-control--error' : ''}`}
              placeholder="e.g. Marco Bellini"
              value={values.Name}
              onChange={handleChange}
            />
            {errors.Name && <span className="form-error">{errors.Name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="team-designation">
              Designation<span className="form-field__required">*</span>
            </label>
            <input
              id="team-designation"
              name="Designation"
              type="text"
              className={`form-control ${errors.Designation ? 'form-control--error' : ''}`}
              placeholder="e.g. Head Barista"
              value={values.Designation}
              onChange={handleChange}
            />
            {errors.Designation && (
              <span className="form-error">{errors.Designation}</span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="team-subtext">Bio / Subtitle</label>
          <textarea
            id="team-subtext"
            name="SubText"
            rows="3"
            className="form-control"
            placeholder="Short role description or specialty note..."
            value={values.SubText}
            onChange={handleChange}
          />
        </div>

        <ImageUpload
          id="team-image-upload"
          label="Profile Photo"
          existingImagePath={values.ExistingImagePath}
          previewDataUrl={values.previewDataUrl}
          fileName={values.ImageFileName}
          onChange={handleImageChange}
          onClear={handleClearImage}
        />
      </form>
    </Modal>
  );
}
