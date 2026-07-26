import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createExpense,
  getExpensesByTrip,
  getTripTotalExpense,
  getTripBalances,
} from "../services/expense.service";

export const createExpenseController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const expense = await createExpense(req.body);

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      data: expense,
    });
  } catch {
    res.status(400).json({
      success: false,
      message: "Failed to add expense",
      data: {},
    });
  }
};

export const getExpensesController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const expenses = await getExpensesByTrip(tripId);

    res.status(200).json({
      success: true,
      message: "Expenses fetched successfully",
      data: expenses,
    });
  } catch {
    res.status(400).json({
      success: false,
      message: "Failed to fetch expenses",
      data: {},
    });
  }
};

export const getExpenseBalancesController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const result = await getTripBalances(tripId);

    res.status(200).json({
      success: true,
      message: "Balances calculated",
      data: result,
    });
  } catch (error) {
    console.error("GET BALANCES ERROR:", error);

    res.status(400).json({
      success: false,
      message: "Failed to calculate balances",
      data: {},
    });
  }
};

export const getExpenseTotalController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const tripId = Array.isArray(req.params.tripId)
      ? req.params.tripId[0]
      : req.params.tripId;

    const total = await getTripTotalExpense(tripId);

    res.status(200).json({
      success: true,
      message: "Total expense calculated",
      data: { total },
    });
  } catch {
    res.status(400).json({
      success: false,
      message: "Failed to calculate expenses",
      data: {},
    });
  }
};