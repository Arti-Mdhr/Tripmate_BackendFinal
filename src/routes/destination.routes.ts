import { Router } from "express";

import { protect } from "../middleware/auth.middleware";

import {
  createDestinationController,
  getDestinationsController,
  getDestinationController,
  updateDestinationController,
  deleteDestinationController,
  searchDestinationController,
} from "../controllers/destination.controller";

const router = Router();

router.post(
  "/",
  protect,
  createDestinationController
);

router.get(
  "/",
  protect,
  getDestinationsController
);

router.get(
  "/search",
  protect,
    searchDestinationController
);

router.put(
  "/:id",
  protect,
  updateDestinationController
);

router.delete(
  "/:id",
  protect,
  deleteDestinationController
);



export default router;