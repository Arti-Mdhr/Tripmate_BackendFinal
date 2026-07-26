"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markTaskComplete = exports.setTaskStatus = exports.deleteTask = exports.updateTask = exports.getTasksByTrip = exports.createTask = void 0;
const Task_1 = __importDefault(require("../models/Task"));
const createTask = async (data) => {
    return await Task_1.default.create(data);
};
exports.createTask = createTask;
const getTasksByTrip = async (tripId) => {
    return await Task_1.default.find({ tripId })
        .populate("assignedTo", "name email")
        .sort({ dueDate: 1 });
};
exports.getTasksByTrip = getTasksByTrip;
const updateTask = async (id, data) => {
    return await Task_1.default.findByIdAndUpdate(id, data, {
        new: true,
    }).populate("assignedTo", "name email");
};
exports.updateTask = updateTask;
const deleteTask = async (id) => {
    return await Task_1.default.findByIdAndDelete(id);
};
exports.deleteTask = deleteTask;
const setTaskStatus = async (id, status) => {
    return await Task_1.default.findByIdAndUpdate(id, { status }, { new: true }).populate("assignedTo", "name email");
};
exports.setTaskStatus = setTaskStatus;
const markTaskComplete = async (id) => {
    return await Task_1.default.findByIdAndUpdate(id, {
        status: "Completed",
    }, {
        new: true,
    });
};
exports.markTaskComplete = markTaskComplete;
