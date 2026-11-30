import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import { isRequired, validateForm } from '../../utils/validators';

const INITIAL_VALUES = {
  DayRange: '',
  TimeRange: '',
  IsClosed: false,
};

const TIME_RANGE_PATTERN = /\d{1,2}(:\d{2})?\s*(AM|PM)?\s*[-–to]+\s*\d{1,2}(:\d{2})?\s*(AM|PM)?/i;

export default function OpeningHourFormModal({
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
        DayRange: initialData.DayRange || '',
        TimeRange: initialData.TimeRange || '',
        IsClosed: initialData.IsClosed === true || initialData.IsClosed === 1,
      });
    } else {
      setValues(INITIAL_VALUES);
    }
    setErrors({});
  }, [isOpen, initialData]);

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
      DayRange: (val) => (!isRequired(val) ? 'Day range is required.' : ''),
      TimeRange: (val, all) => {
        if (!all.IsClosed && !isRequired(val)) {
          return 'Time range is required when the café is open.';
        }
        if (isRequired(val) && !TIME_RANGE_PATTERN.test(val.trim())) {
          return 'Enter a valid time range (e.g. 08:00 AM - 10:00 PM).';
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
      DayRange: values.DayRange.trim(),
      TimeRange: values.TimeRange.trim(),
      IsClosed: Boolean(values.IsClosed),
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={submitting ? undefined : onClose}
      title={isEdit ? 'Edit Opening Hours' : 'Add Opening Hours'}
      subtitle="Manage café operating days, time ranges, and closed days."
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
            form="opening-hour-form"
            className="admin-btn admin-btn--primary"
            disabled={submitting}
          >
            {submitting
              ? isEdit
                ? 'Saving...'
                : 'Adding...'
              : isEdit
              ? 'Save Schedule'
              : 'Add Schedule'}
          </button>
        </div>
      }
    >
      <form id="opening-hour-form" className="admin-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="hours-day-range">
            Day / Day Range<span className="form-field__required">*</span>
          </label>
          <input
            id="hours-day-range"
            name="DayRange"
            type="text"
            className={`form-control ${errors.DayRange ? 'form-control--error' : ''}`}
            placeholder="e.g. Monday - Friday"
            value={values.DayRange}
            onChange={handleChange}
          />
          {errors.DayRange && <span className="form-error">{errors.DayRange}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="hours-time-range">
            Time Range{!values.IsClosed && <span className="form-field__required">*</span>}
          </label>
          <input
            id="hours-time-range"
            name="TimeRange"
            type="text"
            className={`form-control ${errors.TimeRange ? 'form-control--error' : ''}`}
            placeholder="e.g. 08:00 AM - 10:00 PM"
            value={values.TimeRange}
            onChange={handleChange}
          />
          {errors.TimeRange && <span className="form-error">{errors.TimeRange}</span>}
        </div>

        <label className="admin-checkbox">
          <input
            type="checkbox"
            name="IsClosed"
            checked={values.IsClosed}
            onChange={handleChange}
          />
          <span>Mark as Closed</span>
        </label>
      </form>
    </Modal>
  );
}
