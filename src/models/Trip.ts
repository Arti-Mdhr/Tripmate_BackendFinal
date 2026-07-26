import mongoose, { Schema, Document } from "mongoose";

export interface ITrip extends Document {
  title: string;
  description?: string;
  destination: string;

  coverImage?: string;

  status: "Upcoming" | "Ongoing" | "Completed";

  startDate: Date;
  endDate: Date;

  budget: number;

  coordinates: {
    latitude: number;
    longitude: number;
  };

  createdBy: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];

  inviteCode: string;
}

const tripSchema = new Schema<ITrip>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    coverImage: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed"],
      default: "Upcoming",
    },

    description: {
      type: String,
      default: "",
    },

    destination: {
      type: String,
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    budget: {
      type: Number,
      default: 0,
    },

    coordinates: {
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },

    inviteCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    members: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Trip = mongoose.model<ITrip>(
  "Trip",
  tripSchema
);

export default Trip;