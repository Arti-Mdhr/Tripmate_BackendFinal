"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWeatherByTripController = exports.getWeatherByCoordsController = void 0;
const weather_service_1 = require("../services/weather.service");
const apiResponse_1 = require("../utils/apiResponse");
const Trip_1 = __importDefault(require("../models/Trip"));
const getWeatherByCoordsController = async (req, res, next) => {
    try {
        const { lat, lon } = req.query;
        if (!lat || !lon) {
            return res
                .status(400)
                .json((0, apiResponse_1.errorResponse)("lat and lon query parameters are required"));
        }
        const weather = await (0, weather_service_1.getWeatherByCoordinates)(parseFloat(lat), parseFloat(lon));
        return res
            .status(200)
            .json((0, apiResponse_1.successResponse)("Weather fetched successfully", weather));
    }
    catch (error) {
        next(error);
    }
};
exports.getWeatherByCoordsController = getWeatherByCoordsController;
const getWeatherByTripController = async (req, res, next) => {
    try {
        const { tripId } = req.params;
        const trip = await Trip_1.default.findById(tripId);
        if (!trip) {
            return res.status(404).json((0, apiResponse_1.errorResponse)("Trip not found"));
        }
        const weather = await (0, weather_service_1.getWeatherByCoordinates)(trip.coordinates.latitude, trip.coordinates.longitude);
        return res
            .status(200)
            .json((0, apiResponse_1.successResponse)("Weather fetched successfully", weather));
    }
    catch (error) {
        next(error);
    }
};
exports.getWeatherByTripController = getWeatherByTripController;
