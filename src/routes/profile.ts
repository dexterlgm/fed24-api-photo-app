import express from "express";
import { getUser } from "../controllers/profile_controller";

// Profile router
const router = express.Router();

router.get("/", getUser);

export default router;
