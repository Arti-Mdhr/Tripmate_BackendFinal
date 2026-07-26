import mongoose, { Schema, Document } from "mongoose";

export interface ILocation {
  name: string;
  latitude: number;
  longitude: number;
}

export interface IActivity {
  title: string;
  description: string;
  location: ILocation;
  startTime: string;
  endTime: string;
}

export interface IItinerary extends Document {
  tripId: mongoose.Types.ObjectId;
  dayNumber: number;
  date: Date;
  activities: IActivity[];
}

const locationSchema = new Schema<ILocation>(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },
    latitude: {
      type: Number,
      default: 0,
    },
    longitude: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  }
);

const activitySchema = new Schema<IActivity>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    location: {
      type: locationSchema,
      default: () => ({}),
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  }
);

const itinerarySchema = new Schema<IItinerary>(
  {
    tripId: {
      type: Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },
    dayNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    date: {
      type: Date,
      required: true,
    },
    activities: {
      type: [activitySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Itinerary = mongoose.model<IItinerary>(
  "Itinerary",
  itinerarySchema
);

export default Itinerary;