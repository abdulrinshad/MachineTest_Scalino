import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  FolderKanban,
  MessageSquare,
  Quote,
  RefreshCw,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import menuService from '../../services/menuService';
import menuCategoryService from '../../services/menuCategoryService';
import teamService from '../../services/teamService';
import testimonialService from '../../services/testimonialService';
import reservationService from '../../services/reservationService';
import contactService from '../../services/contactService';
import { formatDate, formatDateTime, formatTimeString } from '../../utils/formatDate';
import StatCard from '../../components/admin/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import EmptyState from '../../components/common/EmptyState';
import Badge from '../../components/common/Badge';

const sortNewestFirst = (items = []) =>
  [...items].sort((a, b) => {
    const timeA = a.CreatedOn ? new Date(a.CreatedOn).getTime() : 0;
    const timeB = b.CreatedOn ? new Date(b.CreatedOn).getTime() : 0;
    if (timeB !== timeA) return timeB - timeA;
    return (b.Id ?? 0) - (a.Id ?? 0);
  });

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overview, setOverview] = useState({
    menus: [],
    categories: [],
    teams: [],
    testimonials: [],
    reservations: [],
    messages: [],
  });

  const isMountedRef = useRef(true);
  const latestRequestIdRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadDashboard = useCallback(async () => {
    const requestId = ++latestRequestIdRef.current;
    if (isMountedRef.current) {
      setLoading(true);
      setError(null);
    }

    try {
      const results = await Promise.allSettled([
        menuService.getMenus(),
        menuCategoryService.getMenuCategories(),
        teamService.getTeams(),
        testimonialService.getTestimonials(),
        reservationService.getReservations(),
        contactService.getContactUs(),
      ]);

      if (!isMountedRef.current || requestId !== latestRequestIdRef.current) return;

      const allRejected = results.every((res) => res.status === 'rejected');
      if (allRejected) {
        const firstErr = results[0].reason;
        throw new Error(firstErr?.message || 'Unable to load dashboard overview.');
      }

      const valueAt = (idx) =>
        results[idx].status === 'fulfilled' && Array.isArray(results[idx].value)
          ? results[idx].value
          : [];

      const failedCount = results.filter((res) => res.status === 'rejected').length;
      if (failedCount > 0) {
        setError('Some overview sections could not be loaded. Refresh to retry.');
      }

      setOverview({
        menus: valueAt(0),
        categories: valueAt(1),
        teams: valueAt(2),
        testimonials: valueAt(3),
        reservations: valueAt(4),
        messages: valueAt(5),
      });
    } catch (err) {
      if (isMountedRef.current && requestId === latestRequestIdRef.current) {
        setError(err?.message || 'Unable to load dashboard data.');
      }
    } finally {
      if (isMountedRef.current && requestId === latestRequestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const activeMenusCount = overview.menus.filter(
    (item) => item.IsActive === true || item.IsActive === 1
  ).length;
  const recentReservations = sortNewestFirst(overview.reservations).slice(0, 5);
  const recentMessages = sortNewestFirst(overview.messages).slice(0, 5);

  const hasNoDataAtAll =
    overview.menus.length === 0 &&
    overview.categories.length === 0 &&
    overview.teams.length === 0 &&
    overview.testimonials.length === 0 &&
    overview.reservations.length === 0 &&
    overview.messages.length === 0;

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1>Café Operations Overview</h1>
          <p>Live operational metrics retrieved directly from Scalino Café APIs.</p>
        </div>
        <div className="admin-page-header__actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={loadDashboard}
            disabled={loading}
          >
            <RefreshCw size={15} aria-hidden="true" />
            <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading café dashboard..." />
      ) : error && hasNoDataAtAll ? (
        <ErrorMessage message={error} onRetry={loadDashboard} />
      ) : (
        <>
          {error && (
            <div style={{ marginBottom: '1.25rem' }}>
              <ErrorMessage message={error} onRetry={loadDashboard} />
            </div>
          )}

          <div className="admin-stats-grid">
            <StatCard
              title="Total Menu Items"
              value={overview.menus.length}
              subtitle={`${activeMenusCount} active on menu`}
              icon={UtensilsCrossed}
              to="/admin/menus"
            />
            <StatCard
              title="Menu Categories"
              value={overview.categories.length}
              subtitle="Configured collections"
              icon={FolderKanban}
              to="/admin/categories"
              accent="gold"
            />
            <StatCard
              title="Team Members"
              value={overview.teams.length}
              subtitle="Café staff & baristas"
              icon={Users}
              to="/admin/team"
            />
            <StatCard
              title="Testimonials"
              value={overview.testimonials.length}
              subtitle="Published guest reviews"
              icon={Quote}
              to="/admin/testimonials"
              accent="gold"
            />
            <StatCard
              title="Reservations"
              value={overview.reservations.length}
              subtitle="Table bookings received"
              icon={CalendarCheck}
              to="/admin/reservations"
            />
            <StatCard
              title="Contact Messages"
              value={overview.messages.length}
              subtitle="Guest inquiries"
              icon={MessageSquare}
              to="/admin/messages"
              accent="gold"
            />
          </div>

          <div className="admin-dashboard-panels">
            <section className="admin-panel">
              <div className="admin-panel__header">
                <h2>Recent Reservations</h2>
                <Link to="/admin/reservations" className="admin-panel__link">
                  View all
                </Link>
              </div>
              <div className="admin-panel__body">
                {recentReservations.length === 0 ? (
                  <EmptyState
                    title="No reservations yet"
                    description="Incoming table bookings will appear here."
                  />
                ) : (
                  <ul className="recent-list">
                    {recentReservations.map((res) => (
                      <li key={res.Id} className="recent-list__item">
                        <div className="recent-list__main">
                          <strong>{res.FullName || 'Guest'}</strong>
                          <p>
                            {res.PhoneNo} ·{' '}
                            <Badge variant="gold">
                              {res.BookingCount} {res.BookingCount === 1 ? 'Guest' : 'Guests'}
                            </Badge>
                          </p>
                          {res.Comment && <p>{res.Comment}</p>}
                        </div>
                        <div className="recent-list__meta">
                          <div>{formatDate(res.Date)}</div>
                          <div>{formatTimeString(res.Time)}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-panel__header">
                <h2>Recent Contact Messages</h2>
                <Link to="/admin/messages" className="admin-panel__link">
                  View all
                </Link>
              </div>
              <div className="admin-panel__body">
                {recentMessages.length === 0 ? (
                  <EmptyState
                    title="No contact messages"
                    description="Customer inquiries submitted via Contact Us will appear here."
                  />
                ) : (
                  <ul className="recent-list">
                    {recentMessages.map((msg) => (
                      <li key={msg.Id} className="recent-list__item">
                        <div className="recent-list__main">
                          <strong>{msg.Name || 'Anonymous Guest'}</strong>
                          <p>{msg.Email || 'No email provided'}</p>
                          <p>{msg.Message || '—'}</p>
                        </div>
                        <div className="recent-list__meta">
                          <div>{formatDateTime(msg.CreatedOn)}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
