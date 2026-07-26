"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const weather_controller_1 = require("../controllers/weather.controller");
const router = (0, express_1.Router)();
router.get("/", auth_middleware_1.protect, weather_controller_1.getWeatherByCoordsController);
router.get("/trip/:tripId", auth_middleware_1.protect, weather_controller_1.getWeatherByTripController);
exports.default = router;
