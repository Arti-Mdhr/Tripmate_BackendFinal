import mongoose, { Schema, Document } from "mongoose";

export interface IExpense extends Document {
  tripId: mongoose.Types.ObjectId;
  title: string;
  amount: number;
  category: string;
  paidBy: mongoose.Types.ObjectId;
  splitBetween: mongoose.Types.ObjectId[];
  date: Date;
}

const expenseSchema = new Schema<IExpense>(
  {
    tripId: {
      type: Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      default: "General",
    },

    paidBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    splitBetween: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model<IExpense>(
  "Expense",
  expenseSchema
);

export default Expense;