
// Uchit Joshi

import mongoose from "mongoose";
import Task from "../models/Task.js";

// Create a new task.
export const createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      dueDate: dueDate || null,
      user: req.userId,
    });

    return res.status(201).json({
      message: "Task created successfully.",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Get all tasks belonging to the logged-in user.
export const getTasks = async (req, res, next) => {
  try {
    const filter = { user: req.userId };

    if (req.query.completed === "true") {
      filter.isCompleted = true;
    } else if (req.query.completed === "false") {
      filter.isCompleted = false;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get one task.
export const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findOne({
      _id: id,
      user: req.userId,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    return res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
};

// Update an existing task.
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "isCompleted",
      "dueDate",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update.",
      });
    }

    if (
      updates.title !== undefined &&
      (typeof updates.title !== "string" || !updates.title.trim())
    ) {
      return res.status(400).json({
        message: "Task title cannot be empty.",
      });
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    if (
      updates.isCompleted !== undefined &&
      typeof updates.isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "isCompleted must be true or false.",
      });
    }

    if (updates.dueDate === "") {
      updates.dueDate = null;
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.userId },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      message: "Task updated successfully.",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a task.
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findOneAndDelete({
      _id: id,
      user: req.userId,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully.",
      task,
    });
  } catch (error) {
    next(error);
  }
};
