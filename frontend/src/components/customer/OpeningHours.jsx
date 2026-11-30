import { Clock } from 'lucide-react';

export default function OpeningHours({ hours = [] }) {
  return (
    <div className="opening-hours-card">
      <div className="opening-hours-card__header">
        <Clock size={20} aria-hidden="true" />
        <h3>Café Opening Hours</h3>
      </div>

      <ul className="opening-hours-list">
        {hours.map((item) => {
          const isClosed = item.IsClosed === true || item.IsClosed === 1;
          return (
            <li key={item.Id} className="opening-hours-list__item">
              <div className="opening-hours-list__day">
                <strong>{item.DayRange}</strong>
                {item.TimeRange && <span>{item.TimeRange}</span>}
              </div>
              <span
                className={`opening-hours-list__badge ${
                  isClosed
                    ? 'opening-hours-list__badge--closed'
                    : 'opening-hours-list__badge--open'
                }`}
              >
                {isClosed ? 'Closed' : 'Open'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
