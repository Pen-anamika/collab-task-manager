import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { socket } from "../socket";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const queryClient = useQueryClient();
  
  // 🔥 USE REACT QUERY FOR DATA FETCHING
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks/my");
      return res.data;
    },
  });

  // 🔥 USE REACT QUERY MUTATION FOR DELETE
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  // 🔥 SOCKET.IO REAL-TIME LISTENERS
  useEffect(() => {
    socket.on("task:created", () => {
      console.log("New task created - refreshing...");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    socket.on("task:updated", () => {
      console.log("Task updated - refreshing...");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    socket.on("task:deleted", () => {
      console.log("Task deleted - refreshing...");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    });

    return () => {
      socket.off("task:created");
      socket.off("task:updated");
      socket.off("task:deleted");
    };
  }, [queryClient]);

  if (isLoading) return <p>Loading tasks...</p>;
  
  const handleDeleteTask = (taskId: string) => {
    deleteMutation.mutate(taskId);
  };
  
  return (
    <div style={{ padding: 40 }}>
      <h2>My Tasks</h2>

      <TaskForm onTaskCreated={() => queryClient.invalidateQueries({ queryKey: ["tasks"] })} />

      {tasks.length === 0 && <p>No tasks yet</p>}

      {/* 🔥 FIXED: Use grid layout for proper card spacing */}
      <div className="tasks-grid">
        {tasks.map((task: any) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

