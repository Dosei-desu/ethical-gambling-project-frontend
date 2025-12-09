import { Navigate, useParams } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const userId = localStorage.getItem("userId");
  const { id: routeId } = useParams();

  if (!userId) {
    console.log("Access denied! Rerouting to login page!");
    return <Navigate to="/login" replace />;
  }

  //reroutes users if they attempt to go to an account page not associated with their userid
  if (routeId && routeId !== userId) {
    return <Navigate to={`/account/${userId}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;