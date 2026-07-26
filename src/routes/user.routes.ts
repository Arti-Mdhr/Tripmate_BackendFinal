import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import { searchUsersController } from "../controllers/user.controller";

const router = Router();

router.get(
  "/search",
  protect,
  searchUsersController
);

export default router;