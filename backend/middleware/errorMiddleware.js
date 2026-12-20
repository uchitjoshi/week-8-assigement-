// Uchit Joshi

// Handle requests to routes that do not exist.
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Handle and return errors in a consistent JSON format.
export const errorHandler = (error, req, res, next) => {
  // Use 500 for unexpected server errors.
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Handle invalid data and MongoDB ID errors.
  if (error.name === "ValidationError" || error.name === "CastError") {
    statusCode = 400;
  }

  // Handle invalid JSON request errors.
  if (error.name === "SyntaxError" && error.status === 400) {
    statusCode = 400;
  }

  // Handle duplicate data errors.
  if (error.code === 11000) {
    statusCode = 409;
  }

  // Display the error in the server console.
  console.error(error);

  // Send the error response to the client.
  res.status(statusCode).json({
    message:
      statusCode === 500
        ? "An internal server error occurred."
        : error.message,
  });
};