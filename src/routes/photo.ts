import express from "express";
import { createPhotoRules } from "../validations/photo_rules";
import { store } from "../controllers/photo_controller";

// Photo router
const router = express.Router();

/**
 * POST /photos
 * Create a photo
 */
router.post("/", createPhotoRules, store);

export default router;
