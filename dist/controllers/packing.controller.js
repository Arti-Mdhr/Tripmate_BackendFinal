"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePackingController = exports.updatePackingController = exports.getPackingController = exports.createPackingController = void 0;
const packing_service_1 = require("../services/packing.service");
const createPackingController = async (req, res) => {
    try {
        const packingList = await (0, packing_service_1.createPackingList)(req.body);
        res.status(201).json({
            success: true,
            message: "Packing list created successfully",
            data: packingList,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Unknown error",
            data: {},
        });
    }
};
exports.createPackingController = createPackingController;
const getPackingController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const packingLists = await (0, packing_service_1.getPackingListByTrip)(tripId);
        res.status(200).json({
            success: true,
            message: "Packing list fetched successfully",
            data: packingLists,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to fetch packing list",
            data: {},
        });
    }
};
exports.getPackingController = getPackingController;
const updatePackingController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const packingList = await (0, packing_service_1.updatePackingList)(id, req.body);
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
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to update packing list",
            data: {},
        });
    }
};
exports.updatePackingController = updatePackingController;
const deletePackingController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const deleted = await (0, packing_service_1.deletePackingList)(id);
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
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : "Failed to delete packing list",
            data: {},
        });
    }
};
exports.deletePackingController = deletePackingController;
