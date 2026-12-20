
// Uchit Joshi

// Import Axios to send HTTP requests from the frontend to the backend.
import axios from "axios";

// Create a reusable Axios instance with the backend API address.
const api = axios.create({
  // Set the base URL for all backend API requests.
  baseURL: "http://localhost:5000/api",

  // Set the request content type to JSON.
  headers: {
    "Content-Type": "application/json",
  },
});

// Create a variable to temporarily store the JWT authentication token.
let authToken = null;

// Create a function to set or remove the authentication token.
export const setAuthToken = (token) => {
  // Store the received token in the variable.
  authToken = token;

  // If a token exists, add it to the default request headers.
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    // Remove the authorization header when the user logs out.
    delete api.defaults.headers.common.Authorization;
  }
};

// Create a request interceptor to attach the JWT token to API requests.
api.interceptors.request.use((config) => {
  // Check whether an authentication token is available.
  if (authToken) {
    // Add the token to the Authorization header using Bearer authentication.
    config.headers.Authorization = `Bearer ${authToken}`;
  }

  // Return the updated request configuration before sending the request.
  return config;
});

// Export the Axios instance so other frontend files can communicate with the backend.
export default api;
