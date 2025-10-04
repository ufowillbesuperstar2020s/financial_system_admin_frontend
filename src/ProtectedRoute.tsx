import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { RootState } from './store';

const ProtectedRoute = () => {
  const { logged } = useSelector((state: RootState) => state.user);
  if (!logged) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
