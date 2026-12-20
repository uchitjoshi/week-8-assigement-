
// Uchit Joshi

// Import useState to manage form data and component states.
import { useState } from "react";

// Create the TaskForm component and receive the onAdd function as a prop.
const TaskForm = ({ onAdd }) => {
  // Store the task title entered by the user.
  const [title, setTitle] = useState("");

  // Store the task description entered by the user.
  const [description, setDescription] = useState("");

  // Store the selected task due date.
  const [dueDate, setDueDate] = useState("");

  // Track whether the task is currently being saved.
  const [saving, setSaving] = useState(false);

  // Store error messages if task creation fails.
  const [error, setError] = useState("");

  // Handle form submission when the user adds a new task.
  const handleSubmit = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Check whether the task title contains only spaces or is empty.
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    // Start the saving process and clear previous errors.
    setSaving(true);
    setError("");

    try {
      // Send the new task information to the parent component.
      await onAdd({
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
      });

      // Clear all form fields after successful task creation.
      setTitle("");
      setDescription("");
      setDueDate("");
    } catch (err) {
      // Display the server error or a default error message.
      setError(
        err.response?.data?.message || "Unable to create task."
      );
    } finally {
      // Stop the saving process whether the request succeeds or fails.
      setSaving(false);
    }
  };

  // Display the task creation form.
  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {/* Display the form heading. */}
      <h2>Add a New Task</h2>

      {/* Display an error message when task creation fails. */}
      {error && <div className="alert error">{error}</div>}

      {/* Label and input field for the task title. */}
      <label htmlFor="task-title">Task Title</label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
        placeholder="Enter task title"
        required
      />

      {/* Label and text area for the task description. */}
      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Describe your task"
        rows={3}
      />

      {/* Label and date input for the task due date. */}
      <label htmlFor="task-due-date">Due Date</label>
      <input
        id="task-due-date"
        type="date"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
      />

      {/* Submit the form and display the current saving status. */}
      <button type="submit" disabled={saving}>
        {saving ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
};

// Export TaskForm so it can be imported and used in Dashboard.jsx.
export default TaskForm;
