"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePackingList = exports.updatePackingList = exports.getPackingListByTrip = exports.createPackingList = void 0;
const PackingList_1 = __importDefault(require("../models/PackingList"));
const createPackingList = async (data) => {
    return await PackingList_1.default.create(data);
};
exports.createPackingList = createPackingList;
const getPackingListByTrip = async (tripId) => {
    return await PackingList_1.default.find({ tripId });
};
exports.getPackingListByTrip = getPackingListByTrip;
const updatePackingList = async (id, data) => {
    return await PackingList_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updatePackingList = updatePackingList;
const deletePackingList = async (id) => {
    return await PackingList_1.default.findByIdAndDelete(id);
};
exports.deletePackingList = deletePackingList;
