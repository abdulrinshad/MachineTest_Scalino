import { useState } from 'react';
import toast from 'react-hot-toast';
import { CalendarCheck, CheckCircle2, AlertCircle, Users, Phone } from 'lucide-react';
import reservationService from '../../services/reservationService';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';
import {
  isPositiveNumber,
  isRequired,
  isValidPhone,
  validateForm,
} from '../../utils/validators';
import OpeningHours from '../../components/customer/OpeningHours';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';

const INITIAL_FORM = {
  FullName: '',
  PhoneNo: '',
  Date: '',
  Time: '',
  BookingCount: '2',
  Comment: '',
};

const getTodayDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function ReservationPage() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const hoursState = useFetch(openingHourService.getOpeningHours, {
    initialData: [],
  });

  const todayStr = getTodayDateString();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    const { errors: validationErrors, isValid } = validateForm(formValues, {
      FullName: (val) => (!isRequired(val) ? 'Full name is required.' : ''),
      PhoneNo: (val) =>
        !isRequired(val)
          ? 'Phone number is required.'
          : !isValidPhone(val)
          ? 'Please enter a valid phone number (7–15 digits).'
          : '',
      Date: (val) => {
        if (!isRequired(val)) return 'Reservation date is required.';
        if (val < todayStr) return 'Reservation date cannot be in the past.';
        return '';
      },
      Time: (val) => (!isRequired(val) ? 'Preferred time is required.' : ''),
      BookingCount: (val) =>
        !isPositiveNumber(val) || !Number.isInteger(Number(val))
          ? 'Please enter a valid number of guests (at least 1).'
          : '',
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const normalizedTime =
        formValues.Time.length === 5 ? `${formValues.Time}:00` : formValues.Time;

      // Exact Swagger ReservationModel payload (no invented properties)
      const payload = {
        FullName: formValues.FullName.trim(),
        PhoneNo: formValues.PhoneNo.trim(),
        Time: normalizedTime,
        Date: `${formValues.Date}T00:00:00`,
        BookingCount: Number(formValues.BookingCount),
        Comment: formValues.Comment.trim(),
        CreatedOn: new Date().toISOString(),
      };

      const result = await reservationService.insertReservation(payload);
      const successMsg =
        result?.message && result.message !== 'Success'
          ? result.message
          : 'Your table reservation has been confirmed.';

      toast.success(successMsg);
      setSubmitStatus({ type: 'success', message: successMsg });
      setFormValues(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      const errMsg =
        err?.message || 'Unable to submit your reservation. Please try again.';
      toast.error(errMsg);
      setSubmitStatus({ type: 'error', message: errMsg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">Table Booking</span>
          <h1 className="page-banner__title">Reserve Your Table</h1>
          <p className="page-banner__subtitle">
            Let us prepare a cozy corner for your coffee date, meeting, or family brunch.
          </p>
        </div>
      </section>

      <section className="cafe-section">
        <div className="container form-split">
          <div className="cafe-form-card">
            <h2 className="cafe-form-card__title">Reservation Details</h2>
            <p className="cafe-form-card__subtitle">
              Complete the form below to book your table directly with Scalino Café.
            </p>

            {submitStatus && (
              <div
                className={`form-alert ${
                  submitStatus.type === 'success'
                    ? 'form-alert--success'
                    : 'form-alert--error'
                }`}
                role={submitStatus.type === 'error' ? 'alert' : 'status'}
                style={{ marginBottom: '1.25rem' }}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <form className="cafe-form" onSubmit={handleSubmit} noValidate>
              <div className="cafe-form__row">
                <div className="form-field">
                  <label htmlFor="res-fullname">
                    Full Name<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="res-fullname"
                    name="FullName"
                    type="text"
                    className={`form-control ${
                      errors.FullName ? 'form-control--error' : ''
                    }`}
                    placeholder="e.g. Elena Rossi"
                    value={formValues.FullName}
                    onChange={handleChange}
                    required
                  />
                  {errors.FullName && (
                    <span className="form-error">{errors.FullName}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="res-phone">
                    Phone Number<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="res-phone"
                    name="PhoneNo"
                    type="tel"
                    className={`form-control ${
                      errors.PhoneNo ? 'form-control--error' : ''
                    }`}
                    placeholder="e.g. +1 555 234 5678"
                    value={formValues.PhoneNo}
                    onChange={handleChange}
                    required
                  />
                  {errors.PhoneNo && (
                    <span className="form-error">{errors.PhoneNo}</span>
                  )}
                </div>
              </div>

              <div className="cafe-form__row">
                <div className="form-field">
                  <label htmlFor="res-date">
                    Date<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="res-date"
                    name="Date"
                    type="date"
                    min={todayStr}
                    className={`form-control ${errors.Date ? 'form-control--error' : ''}`}
                    value={formValues.Date}
                    onChange={handleChange}
                    required
                  />
                  {errors.Date && <span className="form-error">{errors.Date}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="res-time">
                    Time<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="res-time"
                    name="Time"
                    type="time"
                    className={`form-control ${errors.Time ? 'form-control--error' : ''}`}
                    value={formValues.Time}
                    onChange={handleChange}
                    required
                  />
                  {errors.Time && <span className="form-error">{errors.Time}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="res-count">
                  Number of Guests<span className="form-field__required">*</span>
                </label>
                <input
                  id="res-count"
                  name="BookingCount"
                  type="number"
                  min="1"
                  max="50"
                  className={`form-control ${
                    errors.BookingCount ? 'form-control--error' : ''
                  }`}
                  value={formValues.BookingCount}
                  onChange={handleChange}
                  required
                />
                {errors.BookingCount && (
                  <span className="form-error">{errors.BookingCount}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="res-comment">Special Requests / Notes</label>
                <textarea
                  id="res-comment"
                  name="Comment"
                  rows="3"
                  className="form-control"
                  placeholder="Window seat preference, dietary notes, or celebration..."
                  value={formValues.Comment}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting}
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>{submitting ? 'Confirming Reservation...' : 'Confirm Reservation'}</span>
              </button>
            </form>
          </div>

          <aside className="info-aside-stack">
            <div className="info-aside-card">
              <h3>Before You Arrive</h3>
              <ul className="info-aside-list">
                <li>
                  <Users size={18} aria-hidden="true" />
                  <span>
                    We hold reserved tables for 15 minutes past your selected time.
                  </span>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <span>
                    Please include an active phone number so our host team can reach you
                    if needed.
                  </span>
                </li>
              </ul>
            </div>

            {hoursState.loading ? (
              <LoadingSpinner label="Loading café hours..." />
            ) : hoursState.error ? (
              <ErrorMessage message={hoursState.error} onRetry={hoursState.refetch} />
            ) : Array.isArray(hoursState.data) && hoursState.data.length > 0 ? (
              <OpeningHours hours={hoursState.data} />
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}
