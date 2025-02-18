/**  
 * Photo controller
 */

import { Debug } from "@prisma/client/runtime/library";
import { createPhoto } from "../services/photo_service";
import { handlePrismaError } from "../exceptions/prisma";
import { CreatePhotoData } from "../types/photo_types";
import { Request, Response } from "express";

// Debug
const debug = Debug("prisma-photoapp:photo_controller");

export const store = async (req: Request, res: Response) => {
	try {
		// Check that user it attached to request
		if(!req.user){
			throw new Error("User missing from request");
		}

		// Format data
		const photoData: CreatePhotoData = {
			title: req.body.title,
			url: req.body.url,
			comment: req.body.comment,
			userId: req.user.id,
		}

		const photo = await createPhoto(photoData);
		res.status(201).send({ status: "success", data: photo });

	} catch (err) {
		debug("Error when trying to create a Photo: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}
