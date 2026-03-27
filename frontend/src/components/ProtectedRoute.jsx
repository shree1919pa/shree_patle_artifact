import { Navigate } from "react-router-dom";

export function UserRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" replace />;

  return children;
}

export function AdminRoute({ children }) {
  const token = localStorage.getItem("adminToken");

  if (!token) return <Navigate to="/admin/login" replace />;

  return children;
}
