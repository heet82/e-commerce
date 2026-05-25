import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const ProtectedRoute = ({ children, role }) => {
  const { session } = useApp();
  const location = useLocation();

  if (!session) return <Navigate to={role === 'admin' ? '/admin/login' : '/login'} state={{ from: location }} replace />;
  if (role && session.role !== role) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
