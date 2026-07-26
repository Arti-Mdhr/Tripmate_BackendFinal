"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.votePoll = exports.getPollsByTrip = exports.getPollById = exports.createPoll = void 0;
const Poll_1 = __importDefault(require("../models/Poll"));
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 6; // matches Miller's Law cap enforced in the Flutter create sheet
const createPoll = async (data) => {
    const question = typeof data.question === "string" ? data.question.trim() : "";
    if (!question) {
        throw new Error("Question is required");
    }
    const options = Array.isArray(data.options) ? data.options : [];
    const cleanedOptions = options
        .map((o) => ({
        text: typeof o?.text === "string" ? o.text.trim() : "",
    }))
        .filter((o) => o.text.length > 0);
    if (cleanedOptions.length < MIN_OPTIONS || cleanedOptions.length > MAX_OPTIONS) {
        throw new Error(`Poll needs between ${MIN_OPTIONS} and ${MAX_OPTIONS} options`);
    }
    if (!data.tripId) {
        throw new Error("tripId is required");
    }
    return await Poll_1.default.create({
        tripId: data.tripId,
        question,
        options: cleanedOptions,
        createdBy: data.createdBy,
    });
};
exports.createPoll = createPoll;
const getPollById = async (id) => {
    return await Poll_1.default.findById(id);
};
exports.getPollById = getPollById;
const getPollsByTrip = async (tripId) => {
    return await Poll_1.default.find({ tripId }).sort({ createdAt: -1 });
};
exports.getPollsByTrip = getPollsByTrip;
const votePoll = async (pollId, optionIndex, userId) => {
    const poll = await Poll_1.default.findById(pollId);
    if (!poll) {
        throw new Error("Poll not found");
    }
    if (typeof optionIndex !== "number" ||
        !Number.isInteger(optionIndex) ||
        optionIndex < 0 ||
        optionIndex >= poll.options.length) {
        throw new Error("Invalid option selected");
    }
    // Remove any existing vote by this user (supports changing your vote)
    poll.options.forEach((option) => {
        option.votes = option.votes.filter((vote) => vote.toString() !== userId);
    });
    poll.options[optionIndex].votes.push(userId);
    await poll.save();
    return poll;
};
exports.votePoll = votePoll;
