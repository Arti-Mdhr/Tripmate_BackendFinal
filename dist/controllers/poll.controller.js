"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPollController = exports.getPollsByTripController = exports.votePollController = exports.createPollController = void 0;
const poll_service_1 = require("../services/poll.service");
const createPollController = async (req, res) => {
    try {
        const poll = await (0, poll_service_1.createPoll)({
            ...req.body,
            createdBy: req.user._id,
        });
        res.status(201).json({
            success: true,
            message: "Poll created successfully",
            data: poll,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to create poll",
            data: {},
        });
    }
};
exports.createPollController = createPollController;
const votePollController = async (req, res) => {
    try {
        const pollId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const { optionIndex } = req.body;
        const poll = await (0, poll_service_1.votePoll)(pollId, optionIndex, req.user._id.toString());
        res.status(200).json({
            success: true,
            message: "Vote submitted",
            data: poll,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Voting failed",
            data: {},
        });
    }
};
exports.votePollController = votePollController;
const getPollsByTripController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const polls = await (0, poll_service_1.getPollsByTrip)(tripId);
        res.status(200).json({
            success: true,
            message: "Polls fetched successfully",
            data: polls,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to fetch polls",
            data: {},
        });
    }
};
exports.getPollsByTripController = getPollsByTripController;
const getPollController = async (req, res) => {
    try {
        const pollId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const poll = await (0, poll_service_1.getPollById)(pollId);
        if (!poll) {
            res.status(404).json({
                success: false,
                message: "Poll not found",
                data: {},
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Poll fetched successfully",
            data: poll,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to fetch poll",
            data: {},
        });
    }
};
exports.getPollController = getPollController;
