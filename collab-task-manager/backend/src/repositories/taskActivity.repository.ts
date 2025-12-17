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
