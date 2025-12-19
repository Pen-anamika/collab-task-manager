import { useState } from "react";
import api from "../api/axios";
import TaskActivity from "./TaskActivity";

interface Props {
  task: any;
  onDelete: (id: string) => void;
  onStatusUpdate?: (updatedTask: any) => void;
}

export default function TaskCard({ task, onDelete, onStatusUpdate }: Props) {
  const [showActivity, setShowActivity] = useState(false);
  const [taskStatus, setTaskStatus] = useState(task.status);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleStatusChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newStatus = e.target.value;
    try {
      console.log(`Updating task ${task.id} status to ${newStatus}`);
      
      const response = await api.patch(`/tasks/${task.id}/status`, {
        status: newStatus,
      });
      
      console.log("Status update response:", response.data);
      setTaskStatus(newStatus);
      if (onStatusUpdate) {
        onStatusUpdate(response.data);
      }
      alert("Task status updated successfully");
    } catch (error: any) {
      console.error("Status update error:", error);
      setTaskStatus(task.status);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) return;
  
    try {
      setIsDeleting(true);
      console.log(`Deleting task ${task.id}`);
      const response = await api.delete(`/tasks/${task.id}`);
      console.log("Delete response:", response.data);
      onDelete(task.id);
      alert("Task deleted successfully");
    } catch (error: any) {
      console.error("Delete error:", error);
      alert(error.response?.data?.message || "Failed to delete task");
    } finally {
      setIsDeleting(false);
    }
  };
  
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <p>
        <strong>Status:</strong> {taskStatus}
      </p>

      <select value={taskStatus} onChange={handleStatusChange} className="task-select">
        <option value="TODO">TODO</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="REVIEW">REVIEW</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      <div className="task-actions">
        <button
          onClick={handleDelete}
          className="btn-delete"
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete Task"}
        </button>

        <button 
          onClick={() => setShowActivity(!showActivity)}
          className="btn-activity"
        >
          {showActivity ? "Hide Activity" : "Show Activity"}
        </button>
      </div>

      {showActivity && <TaskActivity taskId={task.id} />}
    </div>
  );
}
