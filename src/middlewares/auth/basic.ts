/**
 * Basic Middleware
 */

import Debug from "debug";
import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { getUserEmail } from "../../services/user_service";

// Debug
const debug = Debug("prisma-photoapp:basic");

export const basic = async (req: Request, res: Response, next: NextFunction) => {
	// Check that auth header exists
	if (!req.headers.authorization) {
		debug("Authorization header missing");
		res.status(401).send({
			status: "fail", 
			data: { message: "Authorization required" }
		});
		return;
	}

	// Split header and check that the type is "Basic"
	const [authType, base64Payload] = req.headers.authorization.split(" ");

	if (authType.toLowerCase() !== "basic") {
		debug("Authorization type isn't Basic");
		res.status(401).send({
			status: "fail", 
			data: { message: "Authorization required" }
		});
		return;
	}

	const decodedPayload = Buffer.from(base64Payload, "base64").toString("utf8");

	// Seperate user email and password
	const [email, plaintextPassword] = decodedPayload.split(":");

	// Check that both email and password were sent
	if (!email || !plaintextPassword) {
		debug("Email or password missing from request");
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" }
		});
		return;
	}

	// Check that the user exists
	const user = await getUserEmail(email);
	if (!user) {
		debug("User does not exist");
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" }
		});
		return;
	}

	// Verify password
	const password_correct = await bcrypt.compare(plaintextPassword, user.password);
	if (!password_correct) {
		debug("Incorrect password");
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" }
		});
		return;
	}

	// Add authenticated user to req
	req.user = user;

	next();
}
