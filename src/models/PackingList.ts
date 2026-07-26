import mongoose, { Schema, Document } from "mongoose";

interface IPackingItem {
  name: string;
  isCompleted: boolean;
}

export interface IPackingList extends Document {
  tripId: mongoose.Types.ObjectId;
  category: string;
  items: IPackingItem[];
}

const packingItemSchema = new Schema<IPackingItem>(
  {
    name: {
      type: String,
      required: true,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  }
);

const packingListSchema = new Schema<IPackingList>(
  {
    tripId: {
      type: Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    items: [packingItemSchema],
  },
  {
    timestamps: true,
  }
);

const PackingList = mongoose.model<IPackingList>(
  "PackingList",
  packingListSchema
);

export default PackingList;