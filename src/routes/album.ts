import express from "express";
import { addPhotoToAlbumRules, createOrUpdateAlbumRules } from "../validations/album_rules";
import { addPhoto, index, show, store, update } from "../controllers/album_controller";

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
 * PATCH /albums/:albumId
 * Update an album
*/
router.patch("/:albumId", createOrUpdateAlbumRules, update);

/** 
 * POST /albums/:albumId/photos
 * Update an album
*/
router.post("/:albumId/photos", addPhotoToAlbumRules, addPhoto);


export default router;
