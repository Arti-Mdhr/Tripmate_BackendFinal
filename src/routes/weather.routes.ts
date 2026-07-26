import { Router } from "express";

import { protect } from "../middleware/auth.middleware";
import {
  getWeatherByCoordsController,
  getWeatherByTripController,
} from "../controllers/weather.controller";

const router = Router();

router.get("/", protect, getWeatherByCoordsController);
router.get("/trip/:tripId", protect, getWeatherByTripController);

export default router;