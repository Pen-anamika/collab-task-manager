import prisma from "../utils/prisma";

export const createTaskActivity = async (data: {
  taskId: string;
  action: string;
  oldValue?: string;
  newValue?: string;
  performedBy: string;
}) => {
  return prisma.taskActivity.create({
    data,
  });
};
export const getActivitiesForTask = async (taskId: string) => {
  return prisma.taskActivity.findMany({
    where: { taskId },
    orderBy: { createdAt: "desc" },
  });
};
