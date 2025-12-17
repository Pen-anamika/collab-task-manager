import {
    createTask,
    getTasksForUser,
    updateTaskStatus,
  } from "../repositories/task.repository";
  import { createTaskActivity } from "../repositories/taskActivity.repository";
  
  /**
   * CREATE TASK
   */
  export const createTaskService = async (data: any) => {
    return createTask(data);
  };
  
  /**
   * GET MY TASKS
   */
  export const getMyTasksService = async (userId: string) => {
    return getTasksForUser(userId);
  };
  
  /**
   * UPDATE TASK STATUS
   */
  export const updateTaskStatusService = async (
    taskId: string,
    status: any,
    userId: string
  ) => {
    const updated = await updateTaskStatus(taskId, status);
  
    await createTaskActivity({
      taskId,
      action: "STATUS_CHANGED",
      newValue: status,
      performedBy: userId,
    });
  
    return updated;
  };
  