
// Uchit Joshi

// Import functions from React to create and manage authentication context.
import { createContext, useContext, useState } from "react";

// Import the API instance and function for setting or removing the JWT token.
import api, { setAuthToken } from "../services/api";

// Create an authentication context to share user information across components.
const AuthContext = createContext(null);

// Create AuthProvider to provide authentication data and functions to child components.
export const AuthProvider = ({ children }) => {
  // Store the currently logged-in user's information.
  const [user, setUser] = useState(null);

  // Store the JWT token received from the backend.
  const [token, setToken] = useState(null);

  // Track whether a login or signup request is processing.
  const [loading, setLoading] = useState(false);

  // Create a function to authenticate an existing user.
  const login = async (email, password) => {
    // Start the loading process.
    setLoading(true);

    try {
      // Send the user's email and password to the backend login endpoint.
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      // Extract the JWT token and user information from the server response.
      const { token: receivedToken, user: userData } = response.data;

      // Set the token in the API service for future authenticated requests.
      setAuthToken(receivedToken);

      // Store the received token in React state.
      setToken(receivedToken);

      // Store the logged-in user's information.
      setUser(userData);

      // Return the user information after successful login.
      return userData;
    } finally {
      // Stop the loading process even if the request fails.
      setLoading(false);
    }
  };

  // Create a function to register a new user.
  const signup = async (name, email, password) => {
    // Start the loading process.
    setLoading(true);

    try {
      // Send the new user's details to the backend registration endpoint.
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      // Extract the JWT token and user information from the server response.
      const { token: receivedToken, user: userData } = response.data;

      // Set the token in the API service for future authenticated requests.
      setAuthToken(receivedToken);

      // Store the received token in React state.
      setToken(receivedToken);

      // Store the newly registered user's information.
      setUser(userData);

      // Return the user information after successful registration.
      return userData;
    } finally {
      // Stop the loading process even if the request fails.
      setLoading(false);
    }
  };

  // Create a function to log out the current user.
  const logout = () => {
    // Remove the authentication token from the API service.
    setAuthToken(null);

    // Clear the token from React state.
    setToken(null);

    // Remove the logged-in user's information.
    setUser(null);
  };

  // Share authentication information and functions with child components.
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,

        // Check whether a JWT token exists to determine authentication status.
        isAuthenticated: Boolean(token),
      }}
    >
      {/* Render the child components inside the authentication provider. */}
      {children}
    </AuthContext.Provider>
  );
};

// Create a custom hook to access authentication context from other components.
export const useAuth = () => {
  // Get the current authentication context.
  const context = useContext(AuthContext);

  // Prevent the hook from being used outside AuthProvider.
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  // Return authentication data and functions to the component.
  return context;
};
