import { Navigate, useLocation } from 'react-router-dom';
import { getDashboardPath, normalizeRole, useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles?.length) {
    const currentRole = normalizeRole(role);
    const allowed = allowedRoles.map(normalizeRole);
    if (!allowed.includes(currentRole)) {
      return <Navigate to={getDashboardPath(currentRole)} replace />;
    }
  }

  return children;
}
