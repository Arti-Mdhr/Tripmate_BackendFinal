"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinTripByCode = exports.getInviteCode = exports.inviteMember = exports.deleteTrip = exports.updateTrip = exports.getTripById = exports.getAllTrips = exports.createTrip = void 0;
const Trip_1 = __importDefault(require("../models/Trip"));
const generateInviteCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
};
const createUniqueInviteCode = async () => {
    let code = generateInviteCode();
    let existingTrip = await Trip_1.default.findOne({
        inviteCode: code,
    });
    while (existingTrip) {
        code = generateInviteCode();
        existingTrip =
            await Trip_1.default.findOne({
                inviteCode: code,
            });
    }
    return code;
};
const createTrip = async (tripData) => {
    const inviteCode = await createUniqueInviteCode();
    const trip = await Trip_1.default.create({
        ...tripData,
        inviteCode,
        members: [tripData.createdBy],
    });
    return trip;
};
exports.createTrip = createTrip;
const getAllTrips = async (userId) => {
    return await Trip_1.default.find({
        $or: [
            { createdBy: userId },
            { members: userId },
        ],
    })
        .populate("createdBy", "name email")
        .populate("members", "name email");
};
exports.getAllTrips = getAllTrips;
const getTripById = async (id) => {
    return await Trip_1.default.findById(id)
        .populate("createdBy", "name email")
        .populate("members", "name email");
};
exports.getTripById = getTripById;
const updateTrip = async (id, data) => {
    return await Trip_1.default.findByIdAndUpdate(id, data, {
        new: true,
    });
};
exports.updateTrip = updateTrip;
const deleteTrip = async (id) => {
    return await Trip_1.default.findByIdAndDelete(id);
};
exports.deleteTrip = deleteTrip;
const inviteMember = async (tripId, userId) => {
    return await Trip_1.default.findByIdAndUpdate(tripId, {
        $addToSet: {
            members: userId,
        },
    }, {
        new: true,
    })
        .populate("members", "name email")
        .populate("createdBy", "name email");
};
exports.inviteMember = inviteMember;
const getInviteCode = async (tripId) => {
    const trip = await Trip_1.default.findById(tripId);
    if (!trip) {
        return null;
    }
    return trip.inviteCode;
};
exports.getInviteCode = getInviteCode;
const joinTripByCode = async (inviteCode, userId) => {
    const trip = await Trip_1.default.findOneAndUpdate({
        inviteCode: inviteCode.toUpperCase(),
    }, {
        $addToSet: {
            members: userId,
        },
    }, {
        new: true,
    })
        .populate("members", "name email")
        .populate("createdBy", "name email");
    return trip;
};
exports.joinTripByCode = joinTripByCode;
