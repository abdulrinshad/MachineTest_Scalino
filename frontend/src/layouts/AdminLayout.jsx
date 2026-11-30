import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  ChevronRight,
  Clock,
  Coffee,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Quote,
  ShieldCheck,
  Store,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/categories', label: 'Menu Categories', icon: FolderKanban },
  { to: '/admin/menus', label: 'Menu Management', icon: UtensilsCrossed },
  { to: '/admin/team', label: 'Team Management', icon: Users },
  { to: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { to: '/admin/opening-hours', label: 'Opening Hours', icon: Clock },
  { to: '/admin/reservations', label: 'Reservations', icon: CalendarCheck },
  { to: '/admin/messages', label: 'Contact Messages', icon: MessageSquare },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthConfigured } = useAuth();

  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const currentNav =
    ADMIN_NAV_ITEMS.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    ) || ADMIN_NAV_ITEMS[0];

  const isRootDashboard = currentNav.to === '/admin';

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__header">
          <NavLink to="/admin" className="admin-brand" onClick={closeSidebar}>
            <span className="admin-brand__emblem" aria-hidden="true">
              <Coffee size={18} />
            </span>
            <span className="admin-brand__text">
              <strong>SCALINO</strong>
              <small>Admin Console</small>
            </span>
          </NavLink>
          <button
            type="button"
            className="admin-sidebar__close"
            aria-label="Close sidebar"
            onClick={closeSidebar}
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar__section-label">Management</div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `admin-nav__link ${isActive ? 'admin-nav__link--active' : ''}`
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-profile-card">
            <div className="admin-profile-card__avatar" aria-hidden="true">
              <ShieldCheck size={18} />
            </div>
            <div className="admin-profile-card__info">
              <strong>{user?.name || 'Scalino Manager'}</strong>
              <span>
                {isAuthConfigured ? 'Authenticated' : 'Auth integration ready'}
              </span>
            </div>
          </div>

          <NavLink to="/" className="admin-nav__link" onClick={closeSidebar}>
            <Store size={18} aria-hidden="true" />
            <span>View Customer Site</span>
          </NavLink>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="admin-backdrop"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-topbar__toggle"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>

            <nav className="admin-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/admin" className="admin-breadcrumbs__link">
                Admin
              </Link>
              {!isRootDashboard && (
                <>
                  <ChevronRight size={14} aria-hidden="true" />
                  <span className="admin-breadcrumbs__current">{currentNav.label}</span>
                </>
              )}
              {isRootDashboard && (
                <>
                  <ChevronRight size={14} aria-hidden="true" />
                  <span className="admin-breadcrumbs__current">Dashboard</span>
                </>
              )}
            </nav>
          </div>

          <div className="admin-topbar__right">
            <Link to="/" className="admin-topbar__site-link">
              <Store size={15} aria-hidden="true" />
              <span>Live Site</span>
            </Link>

            <div className="admin-topbar__profile">
              <span className="admin-topbar__avatar" aria-hidden="true">
                SC
              </span>
              <div className="admin-topbar__profile-meta">
                <strong>{user?.name || 'Café Admin'}</strong>
                <small>Workspace</small>
              </div>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
