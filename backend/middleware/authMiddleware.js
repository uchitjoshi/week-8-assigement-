
// Uchit Joshi

// Import jsonwebtoken to verify authentication tokens.
import jwt from "jsonwebtoken";

// Create authentication middleware.
const protect = (req, res, next) => {
  try {
    // Check whether the JWT secret is configured.
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "Authentication configuration error.",
      });
    }

    // Get the Authorization header from the request.
    const authHeader = req.headers.authorization;

    // Check whether the Authorization header exists
    // and uses the Bearer token format.
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Please log in first.",
      });
    }

    // Extract the token from the Authorization header.
    const token = authHeader.split(" ")[1];

    // Verify the token using the JWT secret.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store the authenticated user's ID in the request.
    req.userId = decoded.userId;

    // Continue to the next middleware or controller.
    next();
  } catch (error) {
    // Handle expired tokens.
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Your session has expired. Please log in again.",
      });
    }

    // Handle invalid tokens.
    return res.status(401).json({
      message: "Invalid authentication token.",
    });
  }
};

// Export the authentication middleware.
export default protect;
