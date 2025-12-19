import { Router } from "express";
import {
  createTask,
  getMyTasks,
  updateTaskStatus,
  deleteTaskController,
  getTaskActivities,
} from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createTask);
router.get("/:taskId/activities", authMiddleware, getTaskActivities);
router.get("/my", authMiddleware, getMyTasks);
router.patch("/:id/status", authMiddleware, updateTaskStatus);
router.delete("/:id", authMiddleware, deleteTaskController);

export default router;
