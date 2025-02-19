/** 
 * Validation rules for albums
 */

import { body } from "express-validator";

export const createOrUpdateAlbumRules = [
	body("title")
		.isString().withMessage("Title has to be a string").bail()
		.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),
];
