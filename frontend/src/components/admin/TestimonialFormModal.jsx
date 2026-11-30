import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import ImageUpload from '../common/ImageUpload';
import { isRequired, validateForm } from '../../utils/validators';

const INITIAL_VALUES = {
  CustomerName: '',
  Description: '',
  Rating: '5',
  Base64CustomerImage: '',
  CustomerImageFileName: '',
  CustomerExistingImagePath: '',
  previewDataUrl: '',
};

export default function TestimonialFormModal({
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
        CustomerName: initialData.CustomerName || '',
        Description: initialData.Description || '',
        Rating: String(initialData.Rating ?? 5),
        Base64CustomerImage: '',
        CustomerImageFileName: '',
        CustomerExistingImagePath:
          initialData.CustomerImagePath ||
          initialData.CustomerExistingImagePath ||
          '',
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
      Base64CustomerImage: base64,
      CustomerImageFileName: fileName,
      previewDataUrl: dataUrl,
    }));
  };

  const handleClearImage = () => {
    setValues((prev) => ({
      ...prev,
      Base64CustomerImage: '',
      CustomerImageFileName: '',
      CustomerExistingImagePath: '',
      previewDataUrl: '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateForm(values, {
      CustomerName: (val) => (!isRequired(val) ? 'Customer name is required.' : ''),
      Description: (val) => (!isRequired(val) ? 'Review text is required.' : ''),
      Rating: (val) => {
        const num = Number(val);
        if (!Number.isInteger(num) || num < 1 || num > 10) {
          return 'Rating must be a whole number between 1 and 10.';
        }
        return '';
      },
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...(isEdit ? { Id: initialData.Id } : {}),
      CustomerName: values.CustomerName.trim(),
      Description: values.Description.trim(),
      Rating: Number(values.Rating),
      Base64CustomerImage: values.Base64CustomerImage,
      CustomerImageFileName: values.CustomerImageFileName,
      CustomerExistingImagePath: values.CustomerExistingImagePath,
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={submitting ? undefined : onClose}
      title={isEdit ? 'Edit Testimonial' : 'Add Testimonial'}
      subtitle="Matches the exact TestimonialModel schema documented in Swagger."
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
            form="testimonial-form"
            className="admin-btn admin-btn--primary"
            disabled={submitting}
          >
            {submitting
              ? isEdit
                ? 'Saving...'
                : 'Adding...'
              : isEdit
              ? 'Save Changes'
              : 'Add Testimonial'}
          </button>
        </div>
      }
    >
      <form id="testimonial-form" className="admin-form" onSubmit={handleSubmit} noValidate>
        <div className="admin-form__row">
          <div className="form-field">
            <label htmlFor="test-name">
              Customer Name<span className="form-field__required">*</span>
            </label>
            <input
              id="test-name"
              name="CustomerName"
              type="text"
              className={`form-control ${
                errors.CustomerName ? 'form-control--error' : ''
              }`}
              placeholder="e.g. Sophia Laurent"
              value={values.CustomerName}
              onChange={handleChange}
            />
            {errors.CustomerName && (
              <span className="form-error">{errors.CustomerName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="test-rating">
              Rating (1–10)<span className="form-field__required">*</span>
            </label>
            <input
              id="test-rating"
              name="Rating"
              type="number"
              min="1"
              max="10"
              step="1"
              className={`form-control ${errors.Rating ? 'form-control--error' : ''}`}
              value={values.Rating}
              onChange={handleChange}
            />
            {errors.Rating && <span className="form-error">{errors.Rating}</span>}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="test-description">
            Review / Testimonial<span className="form-field__required">*</span>
          </label>
          <textarea
            id="test-description"
            name="Description"
            rows="4"
            className={`form-control ${errors.Description ? 'form-control--error' : ''}`}
            placeholder="Share the guest's feedback..."
            value={values.Description}
            onChange={handleChange}
          />
          {errors.Description && (
            <span className="form-error">{errors.Description}</span>
          )}
        </div>

        <ImageUpload
          id="testimonial-image-upload"
          label="Customer Photo"
          existingImagePath={values.CustomerExistingImagePath}
          previewDataUrl={values.previewDataUrl}
          fileName={values.CustomerImageFileName}
          onChange={handleImageChange}
          onClear={handleClearImage}
        />
      </form>
    </Modal>
  );
}
