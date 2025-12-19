import prisma from "../utils/prisma";
import { createTaskActivity } from "./taskActivity.repository";

/**
 * CREATE TASK
 */
export const createTask = async (data: {
  title: string;
  description: string;
  dueDate: Date;
  priority: any;
  status: any;
  creatorId: string;
  assignedToId: string | null;
}) => {
  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority,
      status: data.status,
      creatorId: data.creatorId,
      assignedToId: data.assignedToId,
    },
  });

  // activity log
  await createTaskActivity({
    taskId: task.id,
    action: "CREATED",
    performedBy: data.creatorId,
  });

  return task;
};

/**
 * GET TASKS FOR USER
 */
export const getTasksForUser = async (userId: string) => {
  return prisma.task.findMany({
    where: {
      OR: [{ creatorId: userId }, { assignedToId: userId }],
    },
    orderBy: { createdAt: "desc" },
  });
};

/**
 * UPDATE TASK STATUS (DB ONLY)
 */
export const updateTaskStatus = async (
  taskId: string,
  status: any
) => {
  return prisma.task.update({
    where: { id: taskId },
    data: { status },
  });
};
export const deleteTask = async (taskId: string, userId: string) => {
  return prisma.task.deleteMany({
    where: {
      id: taskId,
      OR: [
        { creatorId: userId },
        { assignedToId: userId },
      ],
    },
  });
};
