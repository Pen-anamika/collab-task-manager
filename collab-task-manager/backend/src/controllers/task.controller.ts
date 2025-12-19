import { Response } from "express";
import prisma from "../utils/prisma";
import { io } from "../index";
import { AuthRequest } from "../middlewares/auth.middleware";
import { createTaskActivity } from "../repositories/taskActivity.repository";

/**
 * CREATE TASK
 */
export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, dueDate, priority, status, assignedToId } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!title || !dueDate) {
      return res.status(400).json({ message: "Title and dueDate are required" });
    }
    

    const task = await prisma.task.create({
      data: {
        title,
        description: description || "",
        dueDate: new Date(dueDate),
        priority: priority || "MEDIUM",
        status: status || "TODO",
        creatorId: userId,
        assignedToId: assignedToId || null,
      },
    });

    await createTaskActivity({
      taskId: task.id,
      action: "CREATED",
      performedBy: userId,
    });

    // 🔥 EMIT SOCKET EVENT
    io.emit("task:created", task);

    return res.status(201).json(task);
  } catch (error: any) {
    console.error("Create task error:", error);
    return res.status(500).json({ message: error.message || "Failed to create task" });
  }
};

/**
 * GET MY TASKS
 */
export const getMyTasks = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const tasks = await prisma.task.findMany({
      where: {
        OR: [{ creatorId: userId }, { assignedToId: userId }],
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json(tasks);
  } catch (error: any) {
    console.error("Get tasks error:", error);
    return res.status(500).json({ message: error.message || "Failed to fetch tasks" });
  }
};

/**
 * UPDATE TASK STATUS
 */
export const updateTaskStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // Check if user is creator or assignee
    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.creatorId !== userId && task.assignedToId !== userId) {
      return res.status(403).json({ message: "Not authorized to update this task" });
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { status },
    });

    // Log activity
    await createTaskActivity({
      taskId: id,
      action: "STATUS_UPDATED",
      newValue: status,
      performedBy: userId,
    });

    // 🔥 EMIT SOCKET EVENT
    io.emit("task:updated", updatedTask);

    return res.json(updatedTask);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to update status" });
  }
};

/**
 * DELETE TASK
 */
export const deleteTaskController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.creatorId !== userId) {
      return res.status(403).json({ message: "Only creator can delete this task" });
    }

    // Cascade delete will handle activities automatically
    await prisma.task.delete({
      where: { id },
    });

    // 🔥 EMIT SOCKET EVENT
    io.emit("task:deleted", { taskId: id });

    return res.json({ message: "Task deleted successfully" });
  } catch (error: any) {
    console.error("Delete task error:", error);
    return res.status(500).json({ message: error.message || "Failed to delete task" });
  }
};

/**
 * GET TASK ACTIVITIES
 */
export const getTaskActivities = async (req: AuthRequest, res: Response) => {
  try {
    const { taskId } = req.params;

    const activities = await prisma.taskActivity.findMany({
      where: { taskId },
      orderBy: { createdAt: "desc" },
    });

    return res.json(activities);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch task activities" });
  }
};

