import { Navigate } from "react-router";
import Loading from "../Components/common/Loading";
import useAuth from "../hooks/useAuth";

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (!user) {
    return <Navigate to={"/login"} />;
  }
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default RoleBasedRoute;
