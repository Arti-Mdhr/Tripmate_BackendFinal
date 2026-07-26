"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDestinationController = exports.updateDestinationController = exports.getDestinationController = exports.getDestinationsController = exports.createDestinationController = exports.searchDestinationController = void 0;
const destination_service_1 = require("../services/destination.service");
const Destination_1 = __importDefault(require("../models/Destination"));
const searchDestinationController = async (req, res) => {
    const query = req.query.q?.toString() || "";
    const destinations = await Destination_1.default.find({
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
exports.searchDestinationController = searchDestinationController;
const createDestinationController = async (req, res) => {
    try {
        const destination = await (0, destination_service_1.createDestination)(req.body);
        res.status(201).json({
            success: true,
            message: "Destination created successfully",
            data: destination,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Failed to create destination",
            data: {},
        });
    }
};
exports.createDestinationController = createDestinationController;
const getDestinationsController = async (req, res) => {
    const destinations = await (0, destination_service_1.getDestinations)();
    res.status(200).json({
        success: true,
        message: "Destinations fetched successfully",
        data: destinations,
    });
};
exports.getDestinationsController = getDestinationsController;
const getDestinationController = async (req, res) => {
    const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
    const destination = await (0, destination_service_1.getDestinationById)(id);
    res.status(200).json({
        success: true,
        message: "Destination fetched successfully",
        data: destination,
    });
};
exports.getDestinationController = getDestinationController;
const updateDestinationController = async (req, res) => {
    const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
    const destination = await (0, destination_service_1.updateDestination)(id, req.body);
    res.status(200).json({
        success: true,
        message: "Destination updated successfully",
        data: destination,
    });
};
exports.updateDestinationController = updateDestinationController;
const deleteDestinationController = async (req, res) => {
    const id = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;
    await (0, destination_service_1.deleteDestination)(id);
    res.status(200).json({
        success: true,
        message: "Destination deleted successfully",
        data: {},
    });
};
exports.deleteDestinationController = deleteDestinationController;
