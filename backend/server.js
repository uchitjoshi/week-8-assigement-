// Uchit Joshi

import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

// Load environment variables from the .env file.
dotenv.config();

// Create the Express application.
const app = express();

// Allow requests from the React frontend.
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Parse incoming JSON data with a 10 KB size limit.
app.use(express.json({ limit: "10kb" }));

// Create a basic API health-check route.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Collaborative To-Do REST API is running.",
  });
});

// Register authentication and task routes.
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Handle unknown routes and application errors.
app.use(notFound);
app.use(errorHandler);

// Set the server port from environment variables.
const PORT = process.env.PORT || 5000;

// Connect to the database and start the server.
const startServer = async () => {
  try {
    // Check whether the JWT secret is configured.
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from the environment.");
    }

    // Connect to MongoDB before starting the server.
    await connectDB();

    // Start listening for incoming requests.
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    // Display startup errors and stop the application.
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

// Run the server startup function.
startServer();