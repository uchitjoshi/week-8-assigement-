
// Uchit Joshi

// Import useState to manage form data and error messages.
import { useState } from "react";

// Import Link for navigation and Navigate/useNavigate for redirects.
import { Link, Navigate, useNavigate } from "react-router-dom";

// Import the authentication hook to access login functionality and user status.
import { useAuth } from "../context/AuthContext";

// Create the Login component.
const Login = () => {
  // Get the login function, authentication status, and loading state.
  const { login, isAuthenticated, loading } = useAuth();

  // Create navigation functionality for redirecting users.
  const navigate = useNavigate();

  // Store the email entered by the user.
  const [email, setEmail] = useState("");

  // Store the password entered by the user.
  const [password, setPassword] = useState("");

  // Store error messages when login fails.
  const [error, setError] = useState("");

  // Redirect authenticated users directly to the dashboard.
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Handle form submission when the user attempts to log in.
  const handleSubmit = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Clear any previous error message.
    setError("");

    try {
      // Send the email and password to the backend for authentication.
      await login(email, password);

      // Redirect the user to the dashboard after successful login.
      navigate("/dashboard");
    } catch (err) {
      // Display the server error or a default login error message.
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  // Display the login page.
  return (
    <main className="auth-page">
      {/* Create the login form container. */}
      <section className="auth-card">
        <h1>Welcome Back</h1>
        <p>Log in to manage your tasks.</p>

        {/* Display an error message if authentication fails. */}
        {error && <div className="alert error">{error}</div>}

        {/* Create a form for collecting login information. */}
        <form onSubmit={handleSubmit}>
          {/* Label and input field for the user's email address. */}
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          {/* Label and input field for the user's password. */}
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          {/* Submit the login form and show the loading status. */}
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Provide a link for users who do not have an account. */}
        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </section>
    </main>
  );
};

// Export Login so it can be used in App.jsx.
export default Login;
