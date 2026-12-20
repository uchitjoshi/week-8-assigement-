// Uchit Joshi

import mongoose from "mongoose";

// Define the structure and validation rules for users.
const userSchema = new mongoose.Schema(
  {
    // Store the user's name.
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    // Store the user's email address.
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Store the user's password securely.
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },
  },
  {
    // Automatically add createdAt and updatedAt fields.
    timestamps: true,
  }
);

// Create the User model using the schema.
const User = mongoose.model("User", userSchema);

// Export the model for use in other files.
export default User;