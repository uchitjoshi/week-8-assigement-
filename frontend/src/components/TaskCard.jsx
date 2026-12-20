
// Uchit Joshi

// Import useState to manage the component's local state.
import { useState } from "react";

// Create the TaskCard component and receive task data and callback functions.
const TaskCard = ({ task, onUpdate, onDelete }) => {
  // Store whether the task is currently in editing mode.
  const [editing, setEditing] = useState(false);

  // Store the task title.
  const [title, setTitle] = useState(task.title);

  // Store the task description, using an empty string if none exists.
  const [description, setDescription] = useState(
    task.description || ""
  );

  // Store the due date in YYYY-MM-DD format for the date input.
  const [dueDate, setDueDate] = useState(
    task.dueDate ? task.dueDate.slice(0, 10) : ""
  );

  // Track whether the task update is being saved.
  const [saving, setSaving] = useState(false);

  // Store error messages if an operation fails.
  const [error, setError] = useState("");

  // Handle form submission when the user saves task changes.
  const handleUpdate = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Start the saving process and clear previous errors.
    setSaving(true);
    setError("");

    try {
      // Send the updated task information to the parent component.
      await onUpdate(task._id, {
        title,
        description,
        dueDate: dueDate || null,
      });

      // Exit editing mode after a successful update.
      setEditing(false);
    } catch (err) {
      // Display the server error or a default error message.
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    } finally {
      // Stop the saving process whether the request succeeds or fails.
      setSaving(false);
    }
  };

  // Handle changing the task completion status.
  const handleComplete = async () => {
    try {
      // Reverse the current completion status and update the task.
      await onUpdate(task._id, {
        isCompleted: !task.isCompleted,
      });
    } catch (err) {
      // Display an error if the completion update fails.
      setError(
        err.response?.data?.message || "Unable to update task."
      );
    }
  };

  // Handle deleting a task.
  const handleDelete = async () => {
    // Ask the user for confirmation before deleting the task.
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      // Send the delete request to the parent component.
      await onDelete(task._id);
    } catch (err) {
      // Display an error if the deletion fails.
      setError(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  // Display the task card and its available actions.
  return (
    <article className={`task-card ${task.isCompleted ? "completed" : ""}`}>
      {/* Display an error message when an operation fails. */}
      {error && <div className="alert error">{error}</div>}

      {/* Show the editing form when editing is enabled. */}
      {editing ? (
        <form onSubmit={handleUpdate}>
          {/* Input field for editing the task title. */}
          <label htmlFor={`title-${task._id}`}>Task Title</label>
          <input
            id={`title-${task._id}`}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            required
          />

          {/* Text area for editing the task description. */}
          <label htmlFor={`description-${task._id}`}>Description</label>
          <textarea
            id={`description-${task._id}`}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          {/* Date input for editing the task due date. */}
          <label htmlFor={`date-${task._id}`}>Due Date</label>
          <input
            id={`date-${task._id}`}
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />

          {/* Submit the updated task and show saving status. */}
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>

          {/* Cancel editing and return to the task display. */}
          <button
            type="button"
            className="secondary-button"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          {/* Display the task title and its current status. */}
          <div className="task-heading">
            <h3>{task.title}</h3>
            <span className={task.isCompleted ? "status done" : "status pending"}>
              {task.isCompleted ? "Completed" : "Pending"}
            </span>
          </div>

          {/* Display the task description or a default message. */}
          <p>{task.description || "No description provided."}</p>

          {/* Display the formatted due date or indicate that none exists. */}
          <p className="due-date">
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </p>

          {/* Display buttons for completing, editing, and deleting the task. */}
          <div className="task-actions">
            {/* Change the task between completed and pending. */}
            <button type="button" onClick={handleComplete}>
              {task.isCompleted ? "Mark Pending" : "Complete"}
            </button>

            {/* Enable editing mode for the selected task. */}
            <button
              type="button"
              className="secondary-button"
              onClick={() => setEditing(true)}
            >
              Edit
            </button>

            {/* Request confirmation and delete the selected task. */}
            <button
              type="button"
              className="delete-button"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </article>
  );
};

// Export TaskCard so it can be imported and used in Dashboard.jsx.
export default TaskCard;
