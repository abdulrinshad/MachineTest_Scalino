import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, Coffee, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/reservation', label: 'Reservations' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="customer-header">
      <div className="container customer-header__inner">
        <NavLink to="/" className="customer-brand" onClick={closeMenu}>
          <span className="customer-brand__emblem" aria-hidden="true">
            <Coffee size={20} />
          </span>
          <span className="customer-brand__text">
            <strong>SCALINO</strong>
            <small>Artisan Café</small>
          </span>
        </NavLink>

        <button
          type="button"
          className="customer-nav-toggle"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          className={`customer-nav ${mobileMenuOpen ? 'customer-nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `customer-nav__link ${isActive ? 'customer-nav__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/reservation"
            onClick={closeMenu}
            className="customer-nav__cta"
          >
            <CalendarCheck size={15} aria-hidden="true" />
            <span>Book a Table</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
