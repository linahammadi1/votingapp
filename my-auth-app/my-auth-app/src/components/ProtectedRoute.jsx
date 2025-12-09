import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = localStorage.getItem("currentUser");

  // Si user non connecté → Redirect
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
