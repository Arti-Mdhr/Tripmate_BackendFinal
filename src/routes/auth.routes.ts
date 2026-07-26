import { Router } from "express";
import {
  register,
  login,
} from "../controllers/auth.controller";

import { validate } from "../middleware/validate.middleware";

import {
  registerSchema,
  loginSchema,
} from "../validations/auth.validation"

import { protect } from "../middleware/auth.middleware";
import { getProfile } from "../controllers/auth.controller";;

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  register
);

router.post(
  "/login",
  validate(loginSchema),
  login
);

router.get(
  "/profile",
  protect,
  getProfile
);

export default router;