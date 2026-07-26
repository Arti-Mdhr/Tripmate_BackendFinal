import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
  createPoll,
  getPollById,
  getPollsByTrip,
  votePoll,
} from "../services/poll.service";

export const createPollController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const poll = await createPoll({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Poll created successfully",
      data: poll,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to create poll",
      data: {},
    });
  }
};

export const votePollController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const pollId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const { optionIndex } = req.body;

    const poll = await votePoll(
      pollId,
      optionIndex,
      req.user._id.toString()
    );

    res.status(200).json({
      success: true,
      message: "Vote submitted",
      data: poll,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Voting failed",
      data: {},
    });
  }
};

export const getPollsByTripController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const polls = await getPollsByTrip(tripId);

    res.status(200).json({
      success: true,
      message: "Polls fetched successfully",
      data: polls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch polls",
      data: {},
    });
  }
};

export const getPollController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const pollId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const poll = await getPollById(pollId);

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
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch poll",
      data: {},
    });
  }
};