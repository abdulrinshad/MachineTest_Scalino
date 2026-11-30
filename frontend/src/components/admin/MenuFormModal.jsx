import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import {
  isNonNegativeNumber,
  isPositiveNumber,
  isRequired,
  validateForm,
} from '../../utils/validators';

const INITIAL_VALUES = {
  CategoryId: '',
  Name: '',
  Description: '',
  Price: '',
  OfferPrice: '0',
  TagName: '',
  IsActive: true,
};

export default function MenuFormModal({
  isOpen,
  onClose,
  onSubmit,
  categories = [],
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
        CategoryId: String(initialData.CategoryId ?? ''),
        Name: initialData.Name || '',
        Description: initialData.Description || '',
        Price: String(initialData.Price ?? ''),
        OfferPrice: String(initialData.OfferPrice ?? 0),
        TagName: initialData.TagName || '',
        IsActive: initialData.IsActive === true || initialData.IsActive === 1,
      });
    } else {
      setValues({
        ...INITIAL_VALUES,
        CategoryId: categories[0]?.Id ? String(categories[0].Id) : '',
      });
    }
    setErrors({});
  }, [isOpen, initialData, categories]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateForm(values, {
      CategoryId: (val) => (!isRequired(val) ? 'Please select a category.' : ''),
      Name: (val) => (!isRequired(val) ? 'Item name is required.' : ''),
      Description: (val) => (!isRequired(val) ? 'Description is required.' : ''),
      Price: (val) =>
        !isPositiveNumber(val) ? 'Price must be greater than 0.' : '',
      OfferPrice: (val, all) => {
        if (val === '' || val === null || val === undefined) return '';
        if (!isNonNegativeNumber(val)) return 'Offer price cannot be negative.';
        const offer = Number(val);
        const price = Number(all.Price);
        if (offer > 0 && Number.isFinite(price) && offer >= price) {
          return 'Offer price must be lower than original price (or 0 for no offer).';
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
      CategoryId: Number(values.CategoryId),
      Name: values.Name.trim(),
      Description: values.Description.trim(),
      Price: Number(values.Price),
      OfferPrice: values.OfferPrice === '' ? 0 : Number(values.OfferPrice),
      TagName: values.TagName.trim(),
      IsActive: Boolean(values.IsActive),
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={submitting ? undefined : onClose}
      title={isEdit ? 'Edit Menu Item' : 'Add Menu Item'}
      subtitle="Matches the exact MenuModel schema documented in Swagger."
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
            form="menu-item-form"
            className="admin-btn admin-btn--primary"
            disabled={submitting}
          >
            {submitting
              ? isEdit
                ? 'Saving...'
                : 'Creating...'
              : isEdit
              ? 'Save Changes'
              : 'Create Menu Item'}
          </button>
        </div>
      }
    >
      <form id="menu-item-form" className="admin-form" onSubmit={handleSubmit} noValidate>
        <div className="admin-form__row">
          <div className="form-field">
            <label htmlFor="menu-category">
              Category<span className="form-field__required">*</span>
            </label>
            <select
              id="menu-category"
              name="CategoryId"
              className={`form-control ${errors.CategoryId ? 'form-control--error' : ''}`}
              value={values.CategoryId}
              onChange={handleChange}
            >
              <option value="">Select category...</option>
              {categories.map((cat) => (
                <option key={cat.Id} value={cat.Id}>
                  {cat.Name}
                </option>
              ))}
            </select>
            {errors.CategoryId && (
              <span className="form-error">{errors.CategoryId}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="menu-tag">Tag / Badge Name</label>
            <input
              id="menu-tag"
              name="TagName"
              type="text"
              className="form-control"
              placeholder="e.g. Recommend"
              value={values.TagName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="menu-name">
            Item Name<span className="form-field__required">*</span>
          </label>
          <input
            id="menu-name"
            name="Name"
            type="text"
            className={`form-control ${errors.Name ? 'form-control--error' : ''}`}
            placeholder="e.g. Caramel Macchiato"
            value={values.Name}
            onChange={handleChange}
          />
          {errors.Name && <span className="form-error">{errors.Name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="menu-description">
            Description<span className="form-field__required">*</span>
          </label>
          <textarea
            id="menu-description"
            name="Description"
            rows="3"
            className={`form-control ${errors.Description ? 'form-control--error' : ''}`}
            placeholder="Describe ingredients, roast profile, or preparation..."
            value={values.Description}
            onChange={handleChange}
          />
          {errors.Description && (
            <span className="form-error">{errors.Description}</span>
          )}
        </div>

        <div className="admin-form__row">
          <div className="form-field">
            <label htmlFor="menu-price">
              Price<span className="form-field__required">*</span>
            </label>
            <input
              id="menu-price"
              name="Price"
              type="number"
              min="0.01"
              step="0.01"
              className={`form-control ${errors.Price ? 'form-control--error' : ''}`}
              placeholder="0.00"
              value={values.Price}
              onChange={handleChange}
            />
            {errors.Price && <span className="form-error">{errors.Price}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="menu-offer-price">Offer Price (0 if none)</label>
            <input
              id="menu-offer-price"
              name="OfferPrice"
              type="number"
              min="0"
              step="0.01"
              className={`form-control ${errors.OfferPrice ? 'form-control--error' : ''}`}
              placeholder="0.00"
              value={values.OfferPrice}
              onChange={handleChange}
            />
            {errors.OfferPrice && (
              <span className="form-error">{errors.OfferPrice}</span>
            )}
          </div>
        </div>

        <label className="admin-checkbox">
          <input
            type="checkbox"
            name="IsActive"
            checked={values.IsActive}
            onChange={handleChange}
          />
          <span>Active (visible on the public customer menu)</span>
        </label>
      </form>
    </Modal>
  );
}
