import express from "express";
import { createPhotoRules, updatePhotoRules } from "../validations/photo_rules";
import { index, show, store, update } from "../controllers/photo_controller";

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

/**
 * GET /photos/:photoId
 * Get a photo
 */
router.get("/:photoId", show);

/** 
 * PATCH /photos/:photoId
 * Update a photo
*/
router.patch("/:photoId", updatePhotoRules, update);


export default router;
