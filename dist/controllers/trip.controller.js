"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinTripByCodeController = exports.getInviteCodeController = exports.inviteMemberController = exports.deleteTripController = exports.updateTripController = exports.getTripSummaryController = exports.getTripController = exports.getTripsController = exports.createTripController = void 0;
const trip_service_1 = require("../services/trip.service");
const createTripController = async (req, res) => {
    try {
        const trip = await (0, trip_service_1.createTrip)({
            ...req.body,
            createdBy: req.user._id,
        });
        res.status(201).json({
            success: true,
            message: "Trip created successfully",
            data: trip,
        });
    }
    catch (error) {
        console.error("CREATE TRIP ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to create trip",
            data: {},
        });
    }
};
exports.createTripController = createTripController;
const getTripsController = async (req, res) => {
    try {
        const trips = await (0, trip_service_1.getAllTrips)(req.user._id.toString());
        res.status(200).json({
            success: true,
            message: "Trips fetched successfully",
            data: trips,
        });
    }
    catch (error) {
        console.error("GET TRIPS ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch trips",
            data: [],
        });
    }
};
exports.getTripsController = getTripsController;
const getTripController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const trip = await (0, trip_service_1.getTripById)(tripId);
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
    }
    catch (error) {
        console.error("GET TRIP ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch trip",
            data: null,
        });
    }
};
exports.getTripController = getTripController;
const getTripSummaryController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const trip = await (0, trip_service_1.getTripById)(tripId);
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
    }
    catch (error) {
        console.error("GET TRIP SUMMARY ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch trip summary",
            data: {},
        });
    }
};
exports.getTripSummaryController = getTripSummaryController;
const updateTripController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const trip = await (0, trip_service_1.updateTrip)(id, req.body);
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
    }
    catch (error) {
        console.error("UPDATE TRIP ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to update trip",
            data: {},
        });
    }
};
exports.updateTripController = updateTripController;
const deleteTripController = async (req, res) => {
    try {
        const id = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const trip = await (0, trip_service_1.deleteTrip)(id);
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
    }
    catch (error) {
        console.error("DELETE TRIP ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to delete trip",
            data: {},
        });
    }
};
exports.deleteTripController = deleteTripController;
const inviteMemberController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const { userId } = req.body;
        const trip = await (0, trip_service_1.inviteMember)(tripId, userId);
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
    }
    catch (error) {
        console.error("INVITE MEMBER ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to invite member",
            data: {},
        });
    }
};
exports.inviteMemberController = inviteMemberController;
const getInviteCodeController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.id)
            ? req.params.id[0]
            : req.params.id;
        const inviteCode = await (0, trip_service_1.getInviteCode)(tripId);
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
    }
    catch (error) {
        console.error("GET INVITE CODE ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch invite code",
            data: null,
        });
    }
};
exports.getInviteCodeController = getInviteCodeController;
const joinTripByCodeController = async (req, res) => {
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
        const trip = await (0, trip_service_1.joinTripByCode)(inviteCode, req.user._id.toString());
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
    }
    catch (error) {
        console.error("JOIN TRIP ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to join trip",
            data: {},
        });
    }
};
exports.joinTripByCodeController = joinTripByCodeController;
