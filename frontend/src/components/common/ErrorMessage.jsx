import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({
  title = 'Unable to load content',
  message = 'Something went wrong while communicating with the server.',
  onRetry,
}) {
  return (
    <div className="state-box state-box--error" role="alert">
      <AlertCircle className="state-box__icon" size={28} aria-hidden="true" />
      <div className="state-box__content">
        <h3 className="state-box__title">{title}</h3>
        <p className="state-box__text">{message}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn btn--outline-sm" onClick={onRetry}>
          <RefreshCw size={15} aria-hidden="true" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
