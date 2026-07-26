"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDestination = exports.updateDestination = exports.getDestinationById = exports.getDestinations = exports.createDestination = void 0;
const Destination_1 = __importDefault(require("../models/Destination"));
const createDestination = async (data) => {
    return await Destination_1.default.create(data);
};
exports.createDestination = createDestination;
const getDestinations = async () => {
    return await Destination_1.default.find();
};
exports.getDestinations = getDestinations;
const getDestinationById = async (id) => {
    return await Destination_1.default.findById(id);
};
exports.getDestinationById = getDestinationById;
const updateDestination = async (id, data) => {
    return await Destination_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateDestination = updateDestination;
const deleteDestination = async (id) => {
    return await Destination_1.default.findByIdAndDelete(id);
};
exports.deleteDestination = deleteDestination;
