import { Router } from "express";

import { protect } from "../middleware/auth.middleware";

import {
  createPollController,
  votePollController,
  getPollController,
  getPollsByTripController,
} from "../controllers/poll.controller";

const router = Router();

router.post(
  "/",
  protect,
  createPollController
);

router.post(
  "/:id/vote",
  protect,
  votePollController
);

router.get(
  "/:id",
  protect,
  getPollController
);

router.get("/trip/:tripId", protect, getPollsByTripController);
 

export default router;