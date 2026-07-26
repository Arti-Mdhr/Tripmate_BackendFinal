import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createTask,
  getTasksByTrip,
  markTaskComplete,
  updateTask,
  deleteTask,
  setTaskStatus,
} from "../services/task.service";

export const createTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const task = await createTask(req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch {
    res.status(400).json({
      success: false,
      message: "Failed to create task",
      data: {},
    });
  }
};

export const getTasksController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const tasks = await getTasksByTrip(tripId);

    res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch (error) {
    console.error("GET TASKS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      data: [],
    });
  }
};

 export const updateTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const task = await updateTask(id, req.body);

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Task not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);

    res.status(400).json({
      success: false,
      message: "Failed to update task",
      data: {},
    });
  }
};

export const deleteTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const task = await deleteTask(id);

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Task not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);

    res.status(400).json({
      success: false,
      message: "Failed to delete task",
      data: {},
    });
  }
};

export const completeTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

  const task = await markTaskComplete(id);

  res.status(200).json({
    success: true,
    message: "Task completed",
    data: task,
  });
};

export const setTaskStatusController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const { status } = req.body;

    if (!["Pending", "Completed"].includes(status)) {
      res.status(400).json({
        success: false,
        message: "Invalid status value",
        data: {},
      });
      return;
    }

    const task = await setTaskStatus(id, status);

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Task not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Task status updated",
      data: task,
    });
  } catch (error) {
    console.error("SET TASK STATUS ERROR:", error);

    res.status(400).json({
      success: false,
      message: "Failed to update task status",
      data: {},
    });
  }
};

  
;