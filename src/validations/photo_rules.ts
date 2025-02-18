/** 
 * Validation rules for photos
 */

import { body } from "express-validator";

export const createPhotoRules = [
	body("title")
		.isString().withMessage("Title has to be a string").bail()
		.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),

    body("url")
	.isString().withMessage("URL has to be a string").bail()
    .isURL().withMessage("Invalid URL")
	.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),

	body("comment")
        .optional()
		.isString().withMessage("Comment has to be a string").bail()
		.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),
];

export const updatePhotoRules = [
	body("title")
	.optional()
	.isString().withMessage("Title has to be a string").bail()
	.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),

	body("url")
	.optional()
	.isString().withMessage("URL has to be a string").bail()
	.isURL().withMessage("Invalid URL")
	.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),

	body("comment")
	.optional()
	.isString().withMessage("Comment has to be a string").bail()
	.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),
]