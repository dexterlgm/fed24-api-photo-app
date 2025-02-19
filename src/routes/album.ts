import express from "express";
import { createAlbumRules } from "../validations/album_rules";
import { index, show, store } from "../controllers/album_controller";

// Album router
const router = express.Router();

/**
 * POST /albums
 * Create an album
 */
router.post("/", createAlbumRules, store);

/**
 * GET /albums
 * List the user's albums
 */
router.get("/", index);

/**
 * GET /albums/:albumId
 * Get an album
 */
router.get("/:albumId", show);

/** 
 * PATCH /album/:album
 * Update an album
*/
// router.patch("/:albumId", updateAlbumRules, update);


export default router;
