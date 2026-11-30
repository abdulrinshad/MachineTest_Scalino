import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  to,
  accent = 'primary',
}) {
  return (
    <div className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__top">
        <span className="stat-card__label">{title}</span>
        {Icon && (
          <span className="stat-card__icon" aria-hidden="true">
            <Icon size={19} />
          </span>
        )}
      </div>

      <div className="stat-card__value">{value}</div>

      <div className="stat-card__bottom">
        {subtitle && <span className="stat-card__subtitle">{subtitle}</span>}
        {to && (
          <Link to={to} className="stat-card__link">
            <span>Manage</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
