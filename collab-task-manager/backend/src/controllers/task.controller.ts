import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import {
  createTaskService,
  getMyTasksService,
  updateTaskStatusService, // ✅ THIS
} from "../services/task.service";

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const {
      title,
      description,
      dueDate,
      priority,
      status,
      assignedToId,
    } = req.body;

    const task = await createTaskService({
      title,
      description,
      dueDate: new Date(dueDate),
      priority,
      status,
      creatorId: req.userId!,
      assignedToId: assignedToId ?? null,
    });

    res.status(201).json(task);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getMyTasks = async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await getMyTasksService(req.userId!);
    res.json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTaskStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await updateTaskStatusService(
      id,
      status,
      req.userId!
    );

    res.json(updated);
  } catch (err: any) {
    res.status(403).json({ message: err.message });
  }
};
