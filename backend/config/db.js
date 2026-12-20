// Uchit Joshi

// Import Mongoose to connect Node.js with MongoDB.
import mongoose from "mongoose";

// Create an asynchronous function to connect to the database.
const connectDB = async () => {
  try {
    // Connect to MongoDB using the connection string from .env.
    const connection = await mongoose.connect(
      process.env.MONGO_URI
    );

    // Display the connected database host in the terminal.
    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );
  } catch (error) {
    // Display the connection error if MongoDB is unavailable.
    console.error("MongoDB connection failed:", error.message);

    // Stop the application if the database connection fails.
    process.exit(1);
  }
};

// Export the connection function for use in server.js.
export default connectDB;