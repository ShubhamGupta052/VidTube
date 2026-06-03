import { Router } from "express";
import { healthcheck } from "../controllers/healthcheck.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.route("/").get(healthcheck);

export default router;
