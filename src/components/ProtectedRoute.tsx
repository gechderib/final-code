import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useApi';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { getCurrentUser } = useAuth();
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
