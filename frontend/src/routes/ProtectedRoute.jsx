import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * Integration-ready route guard for protected admin routes.
 * While `isAuthConfigured` is false (no backend auth endpoint in Swagger),
 * routes pass through without inventing fake credentials or login flows.
 */
export default function ProtectedRoute({ children, redirectTo = '/' }) {
  const { isAuthenticated, isAuthConfigured, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="route-loading" role="status" aria-live="polite">
        Checking access...
      </div>
    );
  }

  if (isAuthConfigured && !isAuthenticated) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return children || <Outlet />;
}
