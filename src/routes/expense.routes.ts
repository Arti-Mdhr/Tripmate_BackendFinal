import { Router } from "express";

import { protect } from "../middleware/auth.middleware";

import {
  createExpenseController,
  getExpensesController,
  getExpenseTotalController,
  getExpenseBalancesController,
} from "../controllers/expense.controller";

const router = Router();

router.post("/", protect, createExpenseController);

router.get("/trip/:tripId", protect, getExpensesController);

router.get("/trip/:tripId/total", protect, getExpenseTotalController);

router.get(
  "/trip/:tripId/balances",
  protect,
  getExpenseBalancesController
);

export default router;