import mongoose, { Schema, Document } from "mongoose";

interface IPollOption {
  text: string;
  votes: mongoose.Types.ObjectId[];
}

export interface IPoll extends Document {
  tripId: mongoose.Types.ObjectId;
  question: string;
  options: IPollOption[];
  createdBy: mongoose.Types.ObjectId;
}

const optionSchema = new Schema<IPollOption>(
  {
    text: {
      type: String,
      required: true,
    },

    votes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    _id: false,
  }
);

const pollSchema = new Schema<IPoll>(
  {
    tripId: {
      type: Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },

    question: {
      type: String,
      required: true,
    },

    options: [optionSchema],

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Poll = mongoose.model<IPoll>(
  "Poll",
  pollSchema
);

export default Poll;