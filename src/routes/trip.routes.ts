
import { Router } from "express";

import {
  createTripController,
  getTripsController,
  getTripController,
  getTripSummaryController,
  updateTripController,
  deleteTripController,
  inviteMemberController,
  getInviteCodeController,
  joinTripByCodeController,
} from "../controllers/trip.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/", protect, createTripController);

router.get("/", protect, getTripsController);

/*
 * Join trip using invite code
 * IMPORTANT:
 * Must be above /:id routes
 * otherwise Express treats "join" as an id.
 */
router.post(
  "/join",
  protect,
  joinTripByCodeController
);

/*
 * Get invite code for a trip
 */
router.get(
  "/:id/invite",
  protect,
  getInviteCodeController
);

/*
 * Existing manual invite endpoint
 * You may keep this for now or remove later.
 */
router.post(
  "/:id/invite-member",
  protect,
  inviteMemberController
);

router.get(
  "/:id/summary",
  protect,
  getTripSummaryController
);

router.get(
  "/:id",
  protect,
  getTripController
);

router.put(
  "/:id",
  protect,
  updateTripController
);

router.delete(
  "/:id",
  protect,
  deleteTripController
);

export default router;

