import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createItinerary,
  getItineraryByTrip,
  updateItinerary,
  deleteItinerary,
  addActivity,
  removeActivity,
} from "../services/itinerary.service";

const getParam = (param: string | string[] | undefined): string => {
  if (!param) {
    throw new Error("Missing route parameter");
  }

  return Array.isArray(param) ? param[0] : param;
};

export const createItineraryController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const itinerary = await createItinerary(req.body);

    res.status(201).json({
      success: true,
      message: "Itinerary created successfully",
      data: itinerary,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to create itinerary",
      data: {},
    });
  }
};

export const getItineraryController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = getParam(req.params.tripId);

    const itineraries = await getItineraryByTrip(tripId);

    res.status(200).json({
      success: true,
      message: "Itineraries fetched successfully",
      data: itineraries,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to fetch itineraries",
      data: {},
    });
  }
};

export const updateItineraryController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = getParam(req.params.id);

    const itinerary = await updateItinerary(id, req.body);

    res.status(200).json({
      success: true,
      message: "Itinerary updated successfully",
      data: itinerary,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update itinerary",
      data: {},
    });
  }
};

export const deleteItineraryController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = getParam(req.params.id);

    await deleteItinerary(id);

    res.status(200).json({
      success: true,
      message: "Itinerary deleted successfully",
      data: {},
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to delete itinerary",
      data: {},
    });
  }
};

export const addActivityController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = getParam(req.params.id);

    const itinerary = await addActivity(id, req.body);

    res.status(200).json({
      success: true,
      message: "Activity added successfully",
      data: itinerary,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to add activity",
      data: {},
    });
  }
};

export const removeActivityController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = getParam(req.params.id);
    const index = getParam(req.params.index);

    const itinerary = await removeActivity(
      id,
      Number(index)
    );

    res.status(200).json({
      success: true,
      message: "Activity removed successfully",
      data: itinerary,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to remove activity",
      data: {},
    });
  }
};