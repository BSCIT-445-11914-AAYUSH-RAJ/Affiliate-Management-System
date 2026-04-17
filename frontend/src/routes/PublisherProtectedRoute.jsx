import { Navigate, Outlet } from "react-router-dom";

const PublisherProtectedRoute = () => {
  const token = localStorage.getItem("token");
  const admin = localStorage.getItem("user");

  if (!token || !admin) {
    return <Navigate to="/publisher/login" replace />;
  }

  return <Outlet />;
};

export default PublisherProtectedRoute;