import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createTask,
  getMyTasks,
  updateTaskStatus,
} from "../controllers/task.controller";

const router = Router();

router.post("/", authMiddleware, createTask);
router.get("/my", authMiddleware, getMyTasks);
router.patch("/:id/status", authMiddleware, updateTaskStatus);

export default router;
