"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const trip_controller_1 = require("../controllers/trip.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/", auth_middleware_1.protect, trip_controller_1.createTripController);
router.get("/", auth_middleware_1.protect, trip_controller_1.getTripsController);
/*
 * Join trip using invite code
 * IMPORTANT:
 * Must be above /:id routes
 * otherwise Express treats "join" as an id.
 */
router.post("/join", auth_middleware_1.protect, trip_controller_1.joinTripByCodeController);
/*
 * Get invite code for a trip
 */
router.get("/:id/invite", auth_middleware_1.protect, trip_controller_1.getInviteCodeController);
/*
 * Existing manual invite endpoint
 * You may keep this for now or remove later.
 */
router.post("/:id/invite-member", auth_middleware_1.protect, trip_controller_1.inviteMemberController);
router.get("/:id/summary", auth_middleware_1.protect, trip_controller_1.getTripSummaryController);
router.get("/:id", auth_middleware_1.protect, trip_controller_1.getTripController);
router.put("/:id", auth_middleware_1.protect, trip_controller_1.updateTripController);
router.delete("/:id", auth_middleware_1.protect, trip_controller_1.deleteTripController);
exports.default = router;
