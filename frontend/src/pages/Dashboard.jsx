
// Uchit Joshi

// Import React hooks to handle side effects and component state.
import { useEffect, useState } from "react";

// Import useNavigate to redirect users between pages.
import { useNavigate } from "react-router-dom";

// Import authentication functions and user information.
import { useAuth } from "../context/AuthContext";

// Import task data and task management functions.
import { useTasks } from "../context/TaskContext";

// Import the form component for creating new tasks.
import TaskForm from "../components/TaskForm";

// Import the component for displaying individual tasks.
import TaskCard from "../components/TaskCard";

// Create the Dashboard component for managing user tasks.
const Dashboard = () => {
  // Get the logged-in user's information and logout function.
  const { user, logout } = useAuth();

  // Get task data and task management functions from TaskContext.
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    clearTasks,
  } = useTasks();

  // Create navigation functionality for redirecting users.
  const navigate = useNavigate();

  // Store success notification messages.
  const [notice, setNotice] = useState("");

  // Fetch the user's tasks when the dashboard first loads.
  useEffect(() => {
    fetchTasks().catch(() => {});
  }, [fetchTasks]);

  // Handle user logout.
  const handleLogout = () => {
    // Clear task information from frontend state.
    clearTasks();

    // Remove the user's authentication information.
    logout();

    // Redirect the user to the login page.
    navigate("/login");
  };

  // Handle adding a new task.
  const handleAdd = async (taskData) => {
    // Send the new task information to the backend.
    await addTask(taskData);

    // Display a success notification after the task is added.
    setNotice("Task added successfully.");
  };

  // Handle updating an existing task.
  const handleUpdate = async (id, updates) => {
    // Send the updated task information to the backend.
    await updateTask(id, updates);

    // Display a success notification after the task is updated.
    setNotice("Task updated successfully.");
  };

  // Handle deleting an existing task.
  const handleDelete = async (id) => {
    // Delete the selected task through the backend.
    await deleteTask(id);

    // Display a success notification after successful deletion.
    setNotice("Task deleted successfully.");
  };

  // Display the dashboard interface.
  return (
    <main className="dashboard">
      {/* Display the dashboard title, welcome message, and logout button. */}
      <header className="dashboard-header">
        <div>
          <h1>My Task Dashboard</h1>

          {/* Display the logged-in user's name. */}
          <p>Welcome, {user?.name || "User"}!</p>
        </div>

        {/* Allow the user to log out of the application. */}
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Display a success notification after task operations. */}
      {notice && (
        <div className="alert success" role="status">
          {notice}

          {/* Allow the user to dismiss the notification. */}
          <button
            type="button"
            className="close-notice"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      {/* Display an error message if loading tasks fails. */}
      {error && (
        <div className="alert error" role="alert">
          {error}

          {/* Allow the user to retry loading tasks. */}
          <button
            type="button"
            className="close-notice"
            onClick={() => fetchTasks().catch(() => {})}
          >
            Retry
          </button>
        </div>
      )}

      {/* Main dashboard section containing the task form and task list. */}
      <section className="dashboard-content">
        {/* Display the form for creating new tasks. */}
        <TaskForm onAdd={handleAdd} />

        {/* Section for displaying all user tasks. */}
        <section className="task-section">
          <div className="section-heading">
            <h2>Your Tasks</h2>

            {/* Display the total number of tasks. */}
            <span>{tasks.length} tasks</span>
          </div>

          {/* Show loading placeholders while tasks are being retrieved. */}
          {loading ? (
            <div className="task-grid" aria-label="Loading tasks">
              {[1, 2, 3].map((item) => (
                <div className="skeleton-card" key={item}>
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                  <div className="skeleton-line" />
                </div>
              ))}
            </div>

          // Display a message when the user has no tasks.
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks yet</h3>
              <p>Add your first task using the form.</p>
            </div>

          // Display all tasks when task data is available.
          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard
                  // Use the task ID as a unique React key.
                  key={task._id}
                  task={task}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
};

// Export Dashboard so it can be used in App.jsx.
export default Dashboard;
