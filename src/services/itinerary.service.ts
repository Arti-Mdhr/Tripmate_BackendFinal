import mongoose from "mongoose";
import Itinerary, {
  IActivity,
  IItinerary,
} from "../models/Itinerary";

export const createItinerary = async (
  data: Partial<IItinerary>
) => {
  return await Itinerary.create(data);
};

export const getItineraryByTrip = async (
  tripId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(tripId)) {
    throw new Error("Invalid trip id");
  }

  return await Itinerary.find({ tripId }).sort({
    dayNumber: 1,
  });
};

export const updateItinerary = async (
  id: string,
  data: Partial<IItinerary>
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid itinerary id");
  }

  const itinerary = await Itinerary.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!itinerary) {
    throw new Error("Itinerary not found");
  }

  return itinerary;
};

export const deleteItinerary = async (
  id: string
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid itinerary id");
  }

  const itinerary =
    await Itinerary.findByIdAndDelete(id);

  if (!itinerary) {
    throw new Error("Itinerary not found");
  }

  return itinerary;
};

export const addActivity = async (
  itineraryId: string,
  activity: IActivity
) => {
  if (!mongoose.Types.ObjectId.isValid(itineraryId)) {
    throw new Error("Invalid itinerary id");
  }

  const itinerary = await Itinerary.findByIdAndUpdate(
    itineraryId,
    {
      $push: {
        activities: activity,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!itinerary) {
    throw new Error("Itinerary not found");
  }

  return itinerary;
};

export const removeActivity = async (
  itineraryId: string,
  activityIndex: number
) => {
  if (!mongoose.Types.ObjectId.isValid(itineraryId)) {
    throw new Error("Invalid itinerary id");
  }

  const itinerary =
    await Itinerary.findById(itineraryId);

  if (!itinerary) {
    throw new Error("Itinerary not found");
  }

  if (
    activityIndex < 0 ||
    activityIndex >= itinerary.activities.length
  ) {
    throw new Error("Invalid activity index");
  }

  itinerary.activities.splice(activityIndex, 1);

  await itinerary.save();

  return itinerary;
};