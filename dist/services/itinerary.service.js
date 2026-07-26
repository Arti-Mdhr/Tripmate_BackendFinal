"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeActivity = exports.addActivity = exports.deleteItinerary = exports.updateItinerary = exports.getItineraryByTrip = exports.createItinerary = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Itinerary_1 = __importDefault(require("../models/Itinerary"));
const createItinerary = async (data) => {
    return await Itinerary_1.default.create(data);
};
exports.createItinerary = createItinerary;
const getItineraryByTrip = async (tripId) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(tripId)) {
        throw new Error("Invalid trip id");
    }
    return await Itinerary_1.default.find({ tripId }).sort({
        dayNumber: 1,
    });
};
exports.getItineraryByTrip = getItineraryByTrip;
const updateItinerary = async (id, data) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new Error("Invalid itinerary id");
    }
    const itinerary = await Itinerary_1.default.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    });
    if (!itinerary) {
        throw new Error("Itinerary not found");
    }
    return itinerary;
};
exports.updateItinerary = updateItinerary;
const deleteItinerary = async (id) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new Error("Invalid itinerary id");
    }
    const itinerary = await Itinerary_1.default.findByIdAndDelete(id);
    if (!itinerary) {
        throw new Error("Itinerary not found");
    }
    return itinerary;
};
exports.deleteItinerary = deleteItinerary;
const addActivity = async (itineraryId, activity) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(itineraryId)) {
        throw new Error("Invalid itinerary id");
    }
    const itinerary = await Itinerary_1.default.findByIdAndUpdate(itineraryId, {
        $push: {
            activities: activity,
        },
    }, {
        new: true,
        runValidators: true,
    });
    if (!itinerary) {
        throw new Error("Itinerary not found");
    }
    return itinerary;
};
exports.addActivity = addActivity;
const removeActivity = async (itineraryId, activityIndex) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(itineraryId)) {
        throw new Error("Invalid itinerary id");
    }
    const itinerary = await Itinerary_1.default.findById(itineraryId);
    if (!itinerary) {
        throw new Error("Itinerary not found");
    }
    if (activityIndex < 0 ||
        activityIndex >= itinerary.activities.length) {
        throw new Error("Invalid activity index");
    }
    itinerary.activities.splice(activityIndex, 1);
    await itinerary.save();
    return itinerary;
};
exports.removeActivity = removeActivity;
