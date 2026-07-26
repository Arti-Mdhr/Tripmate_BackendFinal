import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createTrip,
  getAllTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  inviteMember,
  getInviteCode,
  joinTripByCode,
} from "../services/trip.service";

export const createTripController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const trip = await createTrip({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Trip created successfully",
      data: trip,
    });
  } catch (error) {
    console.error("CREATE TRIP ERROR:", error);

    res.status(400).json({
      success: false,
      message: "Failed to create trip",
      data: {},
    });
  }
};

export const getTripsController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const trips = await getAllTrips(
      req.user._id.toString()
    );

    res.status(200).json({
      success: true,
      message: "Trips fetched successfully",
      data: trips,
    });
  } catch (error) {
    console.error("GET TRIPS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trips",
      data: [],
    });
  }
};

export const getTripController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const trip = await getTripById(tripId);

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Trip fetched successfully",
      data: trip,
    });
  } catch (error) {
    console.error("GET TRIP ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trip",
      data: null,
    });
  }
};

export const getTripSummaryController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const trip = await getTripById(tripId);

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Trip summary fetched successfully",
      data: {
        members: trip.members?.length || 0,
        budget: trip.budget || 0,
      },
    });
  } catch (error) {
    console.error(
      "GET TRIP SUMMARY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch trip summary",
      data: {},
    });
  }
};

export const updateTripController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const trip = await updateTrip(
      id,
      req.body
    );

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Trip updated successfully",
      data: trip,
    });
  } catch (error) {
    console.error(
      "UPDATE TRIP ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: "Failed to update trip",
      data: {},
    });
  }
};

export const deleteTripController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const trip = await deleteTrip(id);

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Trip deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error(
      "DELETE TRIP ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: "Failed to delete trip",
      data: {},
    });
  }
};

export const inviteMemberController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const { userId } = req.body;

    const trip = await inviteMember(
      tripId,
      userId
    );

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Member invited successfully",
      data: trip,
    });
  } catch (error) {
    console.error(
      "INVITE MEMBER ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: "Failed to invite member",
      data: {},
    });
  }
};

export const getInviteCodeController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const inviteCode = await getInviteCode(
      tripId
    );

    if (!inviteCode) {
      res.status(404).json({
        success: false,
        message: "Trip not found",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Invite code fetched successfully",
      data: {
        inviteCode,
      },
    });
  } catch (error) {
    console.error(
      "GET INVITE CODE ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch invite code",
      data: null,
    });
  }
};

export const joinTripByCodeController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { inviteCode } = req.body;

    if (!inviteCode) {
      res.status(400).json({
        success: false,
        message: "Invite code is required",
        data: null,
      });
      return;
    }

    const trip = await joinTripByCode(
      inviteCode,
      req.user._id.toString()
    );

    if (!trip) {
      res.status(404).json({
        success: false,
        message: "Invalid invite code",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Joined trip successfully",
      data: trip,
    });
  } catch (error) {
    console.error(
      "JOIN TRIP ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message: "Failed to join trip",
      data: {},
    });
  }
};