import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import { isNonNegativeNumber, isRequired, validateForm } from '../../utils/validators';

const INITIAL_VALUES = {
  Name: '',
  SubText: '',
  Priority: '0',
};

export default function CategoryFormModal({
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
        SubText: initialData.SubText || '',
        Priority: String(initialData.Priority ?? 0),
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateForm(values, {
      Name: (val) => (!isRequired(val) ? 'Category name is required.' : ''),
      Priority: (val) =>
        !isNonNegativeNumber(val) || !Number.isInteger(Number(val))
          ? 'Priority must be a whole number (0 or greater).'
          : '',
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...(isEdit ? { Id: initialData.Id } : {}),
      Name: values.Name.trim(),
      SubText: values.SubText.trim(),
      Priority: Number(values.Priority),
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={submitting ? undefined : onClose}
      title={isEdit ? 'Edit Menu Category' : 'Add Menu Category'}
      subtitle="Organize café offerings and control their display priority."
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
            form="category-form"
            className="admin-btn admin-btn--primary"
            disabled={submitting}
          >
            {submitting
              ? isEdit
                ? 'Saving...'
                : 'Creating...'
              : isEdit
              ? 'Save Changes'
              : 'Create Category'}
          </button>
        </div>
      }
    >
      <form id="category-form" className="admin-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="cat-name">
            Category Name<span className="form-field__required">*</span>
          </label>
          <input
            id="cat-name"
            name="Name"
            type="text"
            className={`form-control ${errors.Name ? 'form-control--error' : ''}`}
            placeholder="e.g. Specialty Coffee"
            value={values.Name}
            onChange={handleChange}
          />
          {errors.Name && <span className="form-error">{errors.Name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="cat-subtext">Subtitle / Description</label>
          <input
            id="cat-subtext"
            name="SubText"
            type="text"
            className="form-control"
            placeholder="e.g. Single-origin espresso & pour-overs"
            value={values.SubText}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="cat-priority">
            Display Priority<span className="form-field__required">*</span>
          </label>
          <input
            id="cat-priority"
            name="Priority"
            type="number"
            min="0"
            step="1"
            className={`form-control ${errors.Priority ? 'form-control--error' : ''}`}
            value={values.Priority}
            onChange={handleChange}
          />
          {errors.Priority && <span className="form-error">{errors.Priority}</span>}
        </div>
      </form>
    </Modal>
  );
}
