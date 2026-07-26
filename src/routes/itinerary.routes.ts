import { Router } from "express";
import { protect } from "../middleware/auth.middleware";

import {
  createItineraryController,
  getItineraryController,
  updateItineraryController,
  deleteItineraryController,
  addActivityController,
  removeActivityController,
} from "../controllers/itinerary.controller";

const router = Router();

router.post("/", protect, createItineraryController);

router.get(
  "/trip/:tripId",
  protect,
  getItineraryController
);

router.put(
  "/:id",
  protect,
  updateItineraryController
);

router.delete(
  "/:id",
  protect,
  deleteItineraryController
);

router.post(
  "/:id/activity",
  protect,
  addActivityController
);

router.delete(
  "/:id/activity/:index",
  protect,
  removeActivityController
);

export default router;