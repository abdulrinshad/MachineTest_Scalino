import { Coffee } from 'lucide-react';

export default function EmptyState({
  title = 'Nothing to display yet',
  description = 'Please check back soon for updates.',
  action,
}) {
  return (
    <div className="state-box state-box--empty">
      <Coffee className="state-box__icon" size={30} aria-hidden="true" />
      <h3 className="state-box__title">{title}</h3>
      <p className="state-box__text">{description}</p>
      {action && <div className="state-box__action">{action}</div>}
    </div>
  );
}
