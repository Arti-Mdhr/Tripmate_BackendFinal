import { Request, Response, NextFunction } from "express";

import { getWeatherByCoordinates } from "../services/weather.service";
import { successResponse, errorResponse } from "../utils/apiResponse";
import Trip from "../models/Trip";

export const getWeatherByCoordsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res
        .status(400)
        .json(errorResponse("lat and lon query parameters are required"));
    }

    const weather = await getWeatherByCoordinates(
      parseFloat(lat as string),
      parseFloat(lon as string)
    );

    return res
      .status(200)
      .json(successResponse("Weather fetched successfully", weather));
  } catch (error) {
    next(error);
  }
};

export const getWeatherByTripController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { tripId } = req.params;

    const trip = await Trip.findById(tripId);

    if (!trip) {
      return res.status(404).json(errorResponse("Trip not found"));
    }

    const weather = await getWeatherByCoordinates(
      trip.coordinates.latitude,
      trip.coordinates.longitude
    );

    return res
      .status(200)
      .json(successResponse("Weather fetched successfully", weather));
  } catch (error) {
    next(error);
  }
};