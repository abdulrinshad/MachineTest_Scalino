import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="state-box state-box--loading" role="status" aria-live="polite">
      <Loader2 className="state-box__spinner" size={28} aria-hidden="true" />
      <p className="state-box__text">{label}</p>
    </div>
  );
}
