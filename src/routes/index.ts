/**
 * Main application routes
 */
import express from "express";
import resourceRouter from "./_router";
import { registerUserRules } from "../validations/user_rules";
import { register } from "../controllers/user_controller";
import { basic } from "../middlewares/auth/basic";
import profileRouter from "./profile";
import photoRouter from "./photo";


const router = express.Router();

/**
 * GET /
 */
router.get("/", (_req, res) => {
	res.send({
		message: "But first, let me take a selfie 🤳 https://www.youtube.com/watch?v=kdemFfbS5H0",
	});
});

/**
 * Resource routes
 */
router.use('/albums', resourceRouter);
router.use('/photos', basic, photoRouter);
router.use('/profile', basic, profileRouter);

/** 
 * Register a user
 * POST /register
 */

router.post("/register", registerUserRules, register)

/**
 * Catch-all route handler
 */
router.use((req, res) => {
	// Respond with 404 and a message in JSON-format
	res.status(404).send({
		status: "fail",
		data: {
			message: `Cannot ${req.method} ${req.path}`,
		}
	});
});

export default router;
