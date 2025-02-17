/** 
 * Profile controller
 */

/**
 * Get user profile
 *
 * GET /profile
 */

import { Request, Response } from "express";

export const getUser = async (req: Request, res: Response) => {
	// Make sure user has been authenticated before continuing
	if (!req.user) {
		throw new Error("Authorized user missing from request");
	}

	res.send({
		status: "success",
		data: {
			id: req.user.id,
			email: req.user.email,
            first_name: req.user.first_name,
            last_name: req.user.last_name
		},
	});
}