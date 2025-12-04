import { Navigate, useParams } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const userId = localStorage.getItem("userId");
  const { id: routeId } = useParams();

  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  if (routeId && routeId !== userId) {
    return <Navigate to={`/account/${userId}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;