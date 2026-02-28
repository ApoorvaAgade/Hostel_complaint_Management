import { Navigate } from 'react-router-dom';
import { isLoggedIn, getRole } from '../utils/auth';

const ProtectedRoute = ({ children, allowedRole }) => {
  if (!isLoggedIn()) return <Navigate to="/login" />;
  if (allowedRole && getRole() !== allowedRole) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default ProtectedRoute;