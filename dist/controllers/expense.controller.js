"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExpenseTotalController = exports.getExpenseBalancesController = exports.getExpensesController = exports.createExpenseController = void 0;
const expense_service_1 = require("../services/expense.service");
const createExpenseController = async (req, res) => {
    try {
        const expense = await (0, expense_service_1.createExpense)(req.body);
        res.status(201).json({
            success: true,
            message: "Expense added successfully",
            data: expense,
        });
    }
    catch {
        res.status(400).json({
            success: false,
            message: "Failed to add expense",
            data: {},
        });
    }
};
exports.createExpenseController = createExpenseController;
const getExpensesController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const expenses = await (0, expense_service_1.getExpensesByTrip)(tripId);
        res.status(200).json({
            success: true,
            message: "Expenses fetched successfully",
            data: expenses,
        });
    }
    catch {
        res.status(400).json({
            success: false,
            message: "Failed to fetch expenses",
            data: {},
        });
    }
};
exports.getExpensesController = getExpensesController;
const getExpenseBalancesController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const result = await (0, expense_service_1.getTripBalances)(tripId);
        res.status(200).json({
            success: true,
            message: "Balances calculated",
            data: result,
        });
    }
    catch (error) {
        console.error("GET BALANCES ERROR:", error);
        res.status(400).json({
            success: false,
            message: "Failed to calculate balances",
            data: {},
        });
    }
};
exports.getExpenseBalancesController = getExpenseBalancesController;
const getExpenseTotalController = async (req, res) => {
    try {
        const tripId = Array.isArray(req.params.tripId)
            ? req.params.tripId[0]
            : req.params.tripId;
        const total = await (0, expense_service_1.getTripTotalExpense)(tripId);
        res.status(200).json({
            success: true,
            message: "Total expense calculated",
            data: { total },
        });
    }
    catch {
        res.status(400).json({
            success: false,
            message: "Failed to calculate expenses",
            data: {},
        });
    }
};
exports.getExpenseTotalController = getExpenseTotalController;
