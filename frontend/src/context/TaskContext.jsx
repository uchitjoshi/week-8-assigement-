
// Uchit Joshi

// Import React functions for creating context, managing state, and optimizing functions.
import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

// Import the Axios API instance to communicate with the backend.
import api from "../services/api";

// Create a context to share task information across components.
const TaskContext = createContext(null);

// Create TaskProvider to manage and provide task data to child components.
export const TaskProvider = ({ children }) => {
  // Store all tasks retrieved from the backend.
  const [tasks, setTasks] = useState([]);

  // Track whether a task request is currently loading.
  const [loading, setLoading] = useState(false);

  // Store error messages when task operations fail.
  const [error, setError] = useState("");

  // Create a function to retrieve all tasks from the backend.
  // useCallback keeps the function reference stable between renders.
  const fetchTasks = useCallback(async () => {
    // Start loading and clear previous error messages.
    setLoading(true);
    setError("");

    try {
      // Send a GET request to retrieve tasks from the backend.
      const response = await api.get("/tasks");

      // Update the task list using the data received from the server.
      setTasks(response.data.tasks);
    } catch (err) {
      // Display the server error or a default error message.
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );

      // Pass the error to the component that called this function.
      throw err;
    } finally {
      // Stop loading whether the request succeeds or fails.
      setLoading(false);
    }
  }, []);

  // Create a function to add a new task.
  const addTask = async (taskData) => {
    // Send a POST request with the new task information.
    const response = await api.post("/tasks", taskData);

    // Add the newly created task to the beginning of the task list.
    setTasks((previous) => [
      response.data.task,
      ...previous,
    ]);

    // Return the newly created task.
    return response.data.task;
  };

  // Create a function to update an existing task.
  const updateTask = async (id, updates) => {
    // Send a PATCH request with the task ID and updated information.
    const response = await api.patch(`/tasks/${id}`, updates);

    // Replace the old task with the updated task received from the server.
    setTasks((previous) =>
      previous.map((task) =>
        task._id === id ? response.data.task : task
      )
    );

    // Return the updated task.
    return response.data.task;
  };

  // Create a function to delete a task.
  const deleteTask = async (id) => {
    // Send a DELETE request to remove the selected task from the backend.
    await api.delete(`/tasks/${id}`);

    // Remove the task from the frontend list after successful deletion.
    setTasks((previous) =>
      previous.filter((task) => task._id !== id)
    );
  };

  // Create a function to clear tasks and errors from the frontend state.
  const clearTasks = () => {
    // Reset the task list to an empty array.
    setTasks([]);

    // Clear any existing error message.
    setError("");
  };

  // Share task data and task management functions with child components.
  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        fetchTasks,
        addTask,
        updateTask,
        deleteTask,
        clearTasks,
      }}
    >
      {/* Render child components inside the task provider. */}
      {children}
    </TaskContext.Provider>
  );
};

// Create a custom hook to access task context from other components.
export const useTasks = () => {
  // Get the current task context.
  const context = useContext(TaskContext);

  // Prevent the hook from being used outside TaskProvider.
  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }

  // Return task data and functions to the component.
  return context;
};
