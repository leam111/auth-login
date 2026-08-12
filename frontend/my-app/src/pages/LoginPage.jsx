import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Backend API address (Vite uses VITE_ variables from .env)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function LoginPage() {
  const navigate = useNavigate();

  // Form values the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    // Stop the browser from reloading the page on submit
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Backend sent an error (wrong password, etc.)
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      // Save the JWT token so protected pages can use it later
      localStorage.setItem("token", data.token);
      localStorage.setItem("userEmail", data.user?.email || email);

      // Go to the Home page
      navigate("/home");
    } catch (err) {
      // Usually means the backend is not running
      setError("Cannot reach the server. Is the backend running on port 5000?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page login-page">
      <h1>Login</h1>
      <p className="subtitle">Sign in with your email and password.</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="test@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />

        {/* Show error message under the form if login fails */}
        {error && <p className="form-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="hint">Test account: test@example.com / password123</p>
    </main>
  );
}

export default LoginPage;
