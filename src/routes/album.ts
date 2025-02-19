import express from "express";
import { createOrUpdateAlbumRules } from "../validations/album_rules";
import { index, show, store, update } from "../controllers/album_controller";

// Album router
const router = express.Router();

/**
 * POST /albums
 * Create an album
 */
router.post("/", createOrUpdateAlbumRules, store);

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
router.patch("/:albumId", createOrUpdateAlbumRules, update);


export default router;
