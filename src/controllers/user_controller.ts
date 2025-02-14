/**  
 * User controller
 */

import bcrypt from "bcrypt"
import { matchedData, validationResult } from "express-validator";
import { handlePrismaError } from "../exceptions/prisma";
import { createUser } from "../services/user_service";
import { Request, Response } from "express";
import { Debug } from "@prisma/client/runtime/library";
import { RegisterUserData, RegisterUserResponse } from "../types/user_types";

// Debug
const debug = Debug("prisma-photoapp:user_controller");

// Env variables
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

/** 
 * Register a user
 * POST /register
 */

export const register = async (req: Request, res: Response) => {
    // Validate data
	const validationErrors = validationResult(req);
	if (!validationErrors.isEmpty()) {
		res.status(400).send({
			status: "fail",
			data: validationErrors.array(),
		});
		return;
	}

	const validatedData: RegisterUserData = matchedData(req);

	// Hash and salt password
	const hashed_password = await bcrypt.hash(validatedData.password, SALT_ROUNDS);

	// Add user to database
	try {
		const user = await createUser({
			...validatedData,
			password: hashed_password,
		});

        const userRes: RegisterUserResponse = {
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name
        };

		res.status(201).send({ status: "success", data: userRes });

	} catch (err) {
		debug("Error when creating user %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}