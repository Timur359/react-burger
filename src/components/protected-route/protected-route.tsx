import { Navigate, useLocation } from 'react-router-dom';

import { useAppSelector } from '@services/hooks';

import type { ReactNode } from 'react';

type TProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: ReactNode;
};

export const ProtectedRoute = ({
  onlyUnAuth = false,
  children,
}: TProtectedRouteProps): React.JSX.Element | null => {
  const user = useAppSelector((s) => s.user.user);
  const isAuthChecked = useAppSelector((s) => s.user.isAuthChecked);
  const location = useLocation();

  if (!isAuthChecked) {
    return null;
  }

  if (onlyUnAuth && user) {
    return <Navigate to="/" replace />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
