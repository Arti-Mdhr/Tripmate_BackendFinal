"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setTaskStatusController = exports.completeTaskController = exports.deleteTaskController = exports.updateTaskController = exports.getTasksController = exports.createTaskController = void 0;
const task_service_1 = require("../services/task.service");
const createTaskController = async (req, res) => {
    try {
        const task = await (0, task_service_1.createTask)(req.body);
        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    }
    catch {
        res.status(400).json({
            success: false,
            message: "Failed to create task",
            data: {},
        });
    }
};
exports.createTaskController = createTaskController;
const getTasksController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const tasks = await (0, task_service_1.getTasksByTrip)(tripId);
        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks,
        });
    }
    catch (error) {
        console.error("GET TASKS ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch tasks",
            data: [],
        });
    }
};
exports.getTasksController = getTasksController;
const updateTaskController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const task = await (0, task_service_1.updateTask)(id, req.body);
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
    }
    catch (error) {
        console.error("UPDATE TASK ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to update task",
            data: {},
        });
    }
};
exports.updateTaskController = updateTaskController;
const deleteTaskController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const task = await (0, task_service_1.deleteTask)(id);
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
    }
    catch (error) {
        console.error("DELETE TASK ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to delete task",
            data: {},
        });
    }
};
exports.deleteTaskController = deleteTaskController;
const completeTaskController = async (req, res) => {
    const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
    const task = await (0, task_service_1.markTaskComplete)(id);
    res.status(200).json({
        success: true,
        message: "Task completed",
        data: task,
    });
};
exports.completeTaskController = completeTaskController;
const setTaskStatusController = async (req, res) => {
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
        const task = await (0, task_service_1.setTaskStatus)(id, status);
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
    }
    catch (error) {
        console.error("SET TASK STATUS ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to update task status",
            data: {},
        });
    }
};
exports.setTaskStatusController = setTaskStatusController;
;
