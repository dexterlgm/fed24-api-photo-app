import express from "express";
import { createPhotoRules } from "../validations/photo_rules";
import { index, store } from "../controllers/photo_controller";

// Photo router
const router = express.Router();

/**
 * POST /photos
 * Create a photo
 */
router.post("/", createPhotoRules, store);

/**
 * GET /photos
 * List the user's photos
 */
router.get("/", index);

export default router;
