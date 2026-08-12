import { Navigate } from "react-router-dom";

// ProtectedRoute = a gatekeeper.
// If there is no JWT token in localStorage, send the user to /login.
// If there is a token, show the page they asked for (children).

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
