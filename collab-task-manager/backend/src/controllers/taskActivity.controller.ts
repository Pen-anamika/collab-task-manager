import { Request, Response } from "express";
import { getActivitiesForTask } from "../repositories/taskActivity.repository";

export const getTaskActivities = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;
    const activities = await getActivitiesForTask(taskId);
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch activities" });
  }
};
