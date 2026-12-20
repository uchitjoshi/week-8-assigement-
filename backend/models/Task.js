// Uchit Joshi

import mongoose from "mongoose";

// Define the structure and validation rules for tasks.
const taskSchema = new mongoose.Schema(
  {
    // Store the task title (required, maximum 100 characters).
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: 100,
    },

    // Store the task description.
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Track whether the task is completed.
    isCompleted: {
      type: Boolean,
      default: false,
    },

    // Store the task deadline.
    dueDate: {
      type: Date,
      default: null,
    },

    // Link the task to its owner.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt fields.
    timestamps: true,
  }
);

// Create the Task model using the schema.
const Task = mongoose.model("Task", taskSchema);

// Export the model for use in other files.
export default Task;