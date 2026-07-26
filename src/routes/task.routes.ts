import { Router } from "express";

import { protect } from "../middleware/auth.middleware";

import {
  createTaskController,
  getTasksController,
  completeTaskController,
  updateTaskController,
  deleteTaskController,
  setTaskStatusController,
} from "../controllers/task.controller";

const router = Router();

router.post("/", protect, createTaskController);

router.get("/trip/:tripId", protect, getTasksController);

router.put("/:id/complete", protect, completeTaskController);

router.put("/:id/status", protect, setTaskStatusController);

router.put("/:id", protect, updateTaskController);

router.delete("/:id", protect, deleteTaskController);

export default router;