import { Router } from "express";

import { protect } from "../middleware/auth.middleware";

import {
  createPackingController,
  getPackingController,
  updatePackingController,
  deletePackingController,
} from "../controllers/packing.controller";

const router = Router();

router.post(
  "/",
  protect,
  createPackingController
);

router.get(
  "/trip/:tripId",
  protect,
  getPackingController
);

router.put(
  "/:id",
  protect,
  updatePackingController
);

router.delete(
  "/:id",
  protect,
  deletePackingController
);

export default router;