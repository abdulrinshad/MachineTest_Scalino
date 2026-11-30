import { useState } from 'react';
import toast from 'react-hot-toast';
import { AlertCircle, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import contactService from '../../services/contactService';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';
import { isRequired, isValidEmail, validateForm } from '../../utils/validators';
import OpeningHours from '../../components/customer/OpeningHours';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';

const INITIAL_FORM = {
  Name: '',
  Email: '',
  Message: '',
};

export default function ContactPage() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const hoursState = useFetch(openingHourService.getOpeningHours, {
    initialData: [],
  });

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
      Name: (val) => (!isRequired(val) ? 'Your name is required.' : ''),
      Email: (val) =>
        !isRequired(val)
          ? 'Email address is required.'
          : !isValidEmail(val)
          ? 'Please enter a valid email address.'
          : '',
      Message: (val) =>
        !isRequired(val)
          ? 'Message is required.'
          : val.trim().length < 5
          ? 'Please write at least 5 characters.'
          : '',
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      // Exact Swagger ContactUsModel payload
      const payload = {
        Name: formValues.Name.trim(),
        Email: formValues.Email.trim(),
        Message: formValues.Message.trim(),
        IsViewed: false,
        CreatedOn: new Date().toISOString(),
      };

      const result = await contactService.insertContactUs(payload);
      const successMsg =
        result?.message && result.message !== 'Success'
          ? result.message
          : 'Thank you for reaching out! Our team will respond shortly.';

      toast.success(successMsg);
      setSubmitStatus({ type: 'success', message: successMsg });
      setFormValues(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      const errMsg = err?.message || 'Unable to send your message. Please try again.';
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
          <span className="page-banner__eyebrow">Get In Touch</span>
          <h1 className="page-banner__title">Contact Scalino Café</h1>
          <p className="page-banner__subtitle">
            Questions about private gatherings, menu allergens, or feedback? Write to us
            below.
          </p>
        </div>
      </section>

      <section className="cafe-section">
        <div className="container form-split">
          <div className="cafe-form-card">
            <h2 className="cafe-form-card__title">Send Us a Message</h2>
            <p className="cafe-form-card__subtitle">
              We review every inquiry daily and look forward to hearing from you.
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
                  <label htmlFor="contact-name">
                    Name<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="Name"
                    type="text"
                    className={`form-control ${
                      errors.Name ? 'form-control--error' : ''
                    }`}
                    placeholder="Your full name"
                    value={formValues.Name}
                    onChange={handleChange}
                    required
                  />
                  {errors.Name && <span className="form-error">{errors.Name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">
                    Email<span className="form-field__required">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="Email"
                    type="email"
                    className={`form-control ${
                      errors.Email ? 'form-control--error' : ''
                    }`}
                    placeholder="you@example.com"
                    value={formValues.Email}
                    onChange={handleChange}
                    required
                  />
                  {errors.Email && <span className="form-error">{errors.Email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  Message<span className="form-field__required">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="Message"
                  rows="5"
                  className={`form-control ${
                    errors.Message ? 'form-control--error' : ''
                  }`}
                  placeholder="How can we help you?"
                  value={formValues.Message}
                  onChange={handleChange}
                  required
                />
                {errors.Message && (
                  <span className="form-error">{errors.Message}</span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting}
              >
                <Send size={17} aria-hidden="true" />
                <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

          <aside className="info-aside-stack">
            <div className="info-aside-card">
              <h3>Visit or Reach Us</h3>
              <ul className="info-aside-list">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span>Scalino Roastery &amp; Lounge — Warm Espresso Bar</span>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <span>hello@scalinocafe.com</span>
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
