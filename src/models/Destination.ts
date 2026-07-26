import mongoose, { Schema, Document } from "mongoose";

export interface IDestination extends Document {
  name: string;
  country: string;
  description: string;
  image: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  tags: string[];
}

const destinationSchema = new Schema<IDestination>(
  {
    name: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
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

    tags: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Destination = mongoose.model<IDestination>(
  "Destination",
  destinationSchema
);

export default Destination;