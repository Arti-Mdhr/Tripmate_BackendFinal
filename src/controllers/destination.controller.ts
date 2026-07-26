import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createDestination,
  getDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
} from "../services/destination.service";
import Destination from "../models/Destination";


export const searchDestinationController =
  async (
    req: AuthRequest,
    res: Response
  ): Promise<void> => {
    const query =
      req.query.q?.toString() || "";

    const destinations =
      await Destination.find({
        name: {
          $regex: query,
          $options: "i",
        },
      }).limit(10);

    res.status(200).json({
      success: true,
      message: "Search success",
      data: destinations,
    });
  };

export const createDestinationController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const destination = await createDestination(req.body);

    res.status(201).json({
      success: true,
      message: "Destination created successfully",
      data: destination,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create destination",
      data: {},
    });
  }
};

export const getDestinationsController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const destinations = await getDestinations();

  res.status(200).json({
    success: true,
    message: "Destinations fetched successfully",
    data: destinations,
  });
};

export const getDestinationController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

  const destination = await getDestinationById(id);

  res.status(200).json({
    success: true,
    message: "Destination fetched successfully",
    data: destination,
  });
};

export const updateDestinationController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

  const destination = await updateDestination(
    id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Destination updated successfully",
    data: destination,
  });
};

export const deleteDestinationController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

  await deleteDestination(id);

  res.status(200).json({
    success: true,
    message: "Destination deleted successfully",
    data: {},
  });
};