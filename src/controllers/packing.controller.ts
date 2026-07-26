import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createPackingList,
  getPackingListByTrip,
  updatePackingList,
  deletePackingList,
} from "../services/packing.service";

export const createPackingController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const packingList = await createPackingList(req.body);

    res.status(201).json({
      success: true,
      message: "Packing list created successfully",
      data: packingList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Unknown error",
      data: {},
    });
  }
};

export const getPackingController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const packingLists = await getPackingListByTrip(tripId);

    res.status(200).json({
      success: true,
      message: "Packing list fetched successfully",
      data: packingLists,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch packing list",
      data: {},
    });
  }
};

export const updatePackingController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const packingList = await updatePackingList(id, req.body);

    if (!packingList) {
      res.status(404).json({
        success: false,
        message: "Packing category not found",
        data: {},
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Packing list updated successfully",
      data: packingList,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to update packing list",
      data: {},
    });
  }
};

export const deletePackingController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const deleted = await deletePackingList(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Packing category not found",
        data: {},
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Packing list deleted successfully",
      data: {},
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Failed to delete packing list",
      data: {},
    });
  }
};