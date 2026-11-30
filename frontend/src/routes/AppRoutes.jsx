import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import CustomerLayout from '../layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/customer/HomePage';
import MenuPage from '../pages/customer/MenuPage';
import AboutPage from '../pages/customer/AboutPage';
import ReservationPage from '../pages/customer/ReservationPage';
import ContactPage from '../pages/customer/ContactPage';
import DashboardPage from '../pages/admin/DashboardPage';
import CategoryManagementPage from '../pages/admin/CategoryManagementPage';
import MenuManagementPage from '../pages/admin/MenuManagementPage';
import TeamManagementPage from '../pages/admin/TeamManagementPage';
import TestimonialManagementPage from '../pages/admin/TestimonialManagementPage';
import OpeningHoursPage from '../pages/admin/OpeningHoursPage';
import ReservationsPage from '../pages/admin/ReservationsPage';
import ContactMessagesPage from '../pages/admin/ContactMessagesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="container scaffold-placeholder">
      <span className="scaffold-placeholder__badge">404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <div style={{ marginTop: '1.5rem' }}>
        <Link to="/" className="btn btn--primary">
          Return to Home
        </Link>
      </div>
    </section>
  );
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Customer Website Routes */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="categories" element={<CategoryManagementPage />} />
            <Route path="menus" element={<MenuManagementPage />} />
            <Route path="team" element={<TeamManagementPage />} />
            <Route path="testimonials" element={<TestimonialManagementPage />} />
            <Route path="opening-hours" element={<OpeningHoursPage />} />
            <Route path="reservations" element={<ReservationsPage />} />
            <Route path="messages" element={<ContactMessagesPage />} />
            <Route
              path="*"
              element={
                <section className="scaffold-placeholder">
                  <span className="scaffold-placeholder__badge">404</span>
                  <h1>Admin Page Not Found</h1>
                  <p>The requested admin section does not exist.</p>
                  <div style={{ marginTop: '1.5rem' }}>
                    <Link to="/admin" className="admin-btn admin-btn--primary">
                      Return to Dashboard
                    </Link>
                  </div>
                </section>
              }
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
