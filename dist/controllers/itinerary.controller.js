"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeActivityController = exports.addActivityController = exports.deleteItineraryController = exports.updateItineraryController = exports.getItineraryController = exports.createItineraryController = void 0;
const itinerary_service_1 = require("../services/itinerary.service");
const getParam = (param) => {
    if (!param) {
        throw new Error("Missing route parameter");
    }
    return Array.isArray(param) ? param[0] : param;
};
const createItineraryController = async (req, res) => {
    try {
        const itinerary = await (0, itinerary_service_1.createItinerary)(req.body);
        res.status(201).json({
            success: true,
            message: "Itinerary created successfully",
            data: itinerary,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to create itinerary",
            data: {},
        });
    }
};
exports.createItineraryController = createItineraryController;
const getItineraryController = async (req, res) => {
    try {
        const tripId = getParam(req.params.tripId);
        const itineraries = await (0, itinerary_service_1.getItineraryByTrip)(tripId);
        res.status(200).json({
            success: true,
            message: "Itineraries fetched successfully",
            data: itineraries,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch itineraries",
            data: {},
        });
    }
};
exports.getItineraryController = getItineraryController;
const updateItineraryController = async (req, res) => {
    try {
        const id = getParam(req.params.id);
        const itinerary = await (0, itinerary_service_1.updateItinerary)(id, req.body);
        res.status(200).json({
            success: true,
            message: "Itinerary updated successfully",
            data: itinerary,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to update itinerary",
            data: {},
        });
    }
};
exports.updateItineraryController = updateItineraryController;
const deleteItineraryController = async (req, res) => {
    try {
        const id = getParam(req.params.id);
        await (0, itinerary_service_1.deleteItinerary)(id);
        res.status(200).json({
            success: true,
            message: "Itinerary deleted successfully",
            data: {},
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to delete itinerary",
            data: {},
        });
    }
};
exports.deleteItineraryController = deleteItineraryController;
const addActivityController = async (req, res) => {
    try {
        const id = getParam(req.params.id);
        const itinerary = await (0, itinerary_service_1.addActivity)(id, req.body);
        res.status(200).json({
            success: true,
            message: "Activity added successfully",
            data: itinerary,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to add activity",
            data: {},
        });
    }
};
exports.addActivityController = addActivityController;
const removeActivityController = async (req, res) => {
    try {
        const id = getParam(req.params.id);
        const index = getParam(req.params.index);
        const itinerary = await (0, itinerary_service_1.removeActivity)(id, Number(index));
        res.status(200).json({
            success: true,
            message: "Activity removed successfully",
            data: itinerary,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to remove activity",
            data: {},
        });
    }
};
exports.removeActivityController = removeActivityController;
