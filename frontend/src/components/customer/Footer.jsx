import { Link } from 'react-router-dom';
import { Clock, Coffee, Mail, MapPin } from 'lucide-react';
import openingHourService from '../../services/openingHourService';
import { useFetch } from '../../hooks/useFetch';

export default function Footer() {
  const { data: hours } = useFetch(openingHourService.getOpeningHours, {
    initialData: [],
  });

  return (
    <footer className="customer-footer">
      <div className="container customer-footer__grid">
        <div className="customer-footer__col">
          <div className="customer-footer__brand">
            <Coffee size={20} aria-hidden="true" />
            <span>SCALINO ARTISAN CAFÉ</span>
          </div>
          <p className="customer-footer__tagline">
            Small-batch espresso, warm artisan bakes, and unhurried hospitality crafted
            daily for coffee lovers.
          </p>
          <div className="customer-footer__meta">
            <span>
              <MapPin size={15} aria-hidden="true" />
              Scalino Roastery &amp; Lounge
            </span>
            <span>
              <Mail size={15} aria-hidden="true" />
              hello@scalinocafe.com
            </span>
          </div>
        </div>

        <div className="customer-footer__col">
          <h3 className="customer-footer__heading">Explore</h3>
          <ul className="customer-footer__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">About &amp; Team</Link></li>
            <li><Link to="/reservation">Reserve a Table</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="customer-footer__col">
          <h3 className="customer-footer__heading">
            <Clock size={15} aria-hidden="true" />
            <span>Opening Hours</span>
          </h3>
          {Array.isArray(hours) && hours.length > 0 ? (
            <ul className="customer-footer__hours">
              {hours.map((entry) => {
                const isClosed = entry.IsClosed === true || entry.IsClosed === 1;
                return (
                  <li key={entry.Id}>
                    <span>{entry.DayRange}</span>
                    <span>
                      {isClosed
                        ? entry.TimeRange
                          ? `${entry.TimeRange} (Closed)`
                          : 'Closed'
                        : entry.TimeRange || 'Open'}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="customer-footer__muted">Hours updated regularly in-store.</p>
          )}
        </div>
      </div>

      <div className="customer-footer__bottom">
        <div className="container customer-footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} Scalino Café. All rights reserved.</p>
          <Link to="/admin" className="customer-footer__admin">
            Staff Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
