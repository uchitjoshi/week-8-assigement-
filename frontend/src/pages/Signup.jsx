
// Uchit Joshi

// Import useState to manage form data and error messages.
import { useState } from "react";

// Import Link for navigation and Navigate/useNavigate for redirects.
import { Link, Navigate, useNavigate } from "react-router-dom";

// Import the authentication hook to access signup functionality and user status.
import { useAuth } from "../context/AuthContext";

// Create the Signup component.
const Signup = () => {
  // Get the signup function, authentication status, and loading state.
  const { signup, isAuthenticated, loading } = useAuth();

  // Create navigation functionality for redirecting users.
  const navigate = useNavigate();

  // Store the full name entered by the user.
  const [name, setName] = useState("");

  // Store the email address entered by the user.
  const [email, setEmail] = useState("");

  // Store the password entered by the user.
  const [password, setPassword] = useState("");

  // Store error messages when registration fails.
  const [error, setError] = useState("");

  // Redirect authenticated users directly to the dashboard.
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Handle form submission when the user creates an account.
  const handleSubmit = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Clear any previous error message.
    setError("");

    try {
      // Send the user's name, email, and password to the backend.
      await signup(name, email, password);

      // Redirect the user to the dashboard after successful registration.
      navigate("/dashboard");
    } catch (err) {
      // Display the signup error in the browser console for debugging.
      console.error("Signup error:", err);

      // Display the server error or a default registration error message.
      setError(
        err.response?.data?.message ||
        err.message ||
        "Registration failed. Please try again."
      );
    }
  };

  // Display the signup page.
  return (
    <main className="auth-page">
      {/* Create the registration form container. */}
      <section className="auth-card">
        <h1>Create Account</h1>
        <p>Sign up to organize your daily tasks.</p>

        {/* Display an error message if registration fails. */}
        {error && <div className="alert error">{error}</div>}

        {/* Create a form for collecting new user information. */}
        <form onSubmit={handleSubmit}>
          {/* Label and input field for the user's full name. */}
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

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

          {/* Label and input field for creating a new password. */}
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 6 characters"
            minLength={6}
            autoComplete="new-password"
            required
          />

          {/* Submit the signup form and display the loading status. */}
          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Provide a link for users who already have an account. */}
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
};

// Export Signup so it can be used in App.jsx.
export default Signup;
