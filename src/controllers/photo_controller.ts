/**  
 * Photo controller
 */

import { Debug } from "@prisma/client/runtime/library";
import { createPhoto, getPhoto, getUserPhotos } from "../services/photo_service";
import { handlePrismaError } from "../exceptions/prisma";
import { CreatePhotoData } from "../types/photo_types";
import { Request, Response } from "express";
import { TypedRequestBody, TypedRequestParams } from "../types/Request_types";
import { matchedData } from "express-validator";

// Debug
const debug = Debug("prisma-photoapp:photo_controller");

// Get all photos
export const index = async (req: TypedRequestBody< never >, res: Response) => {
	try {
		// Check that user is attached to request
		if(!req.user){
			throw new Error("User missing from request");
		}

		const photos = await getUserPhotos(req.user.id);

		res.send({ status: "success", data: photos });
	} catch(err) {
		debug("Error when trying to get user's books: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}

// Get a single book
export const show = async (req: TypedRequestParams<{ photoId: number }>, res: Response) => {
	const photoId = Number(req.params.photoId);
	if (!photoId) {
		res.status(400).send({ status: "fail", data: { message: "Invalid ID" }});
		return;
	}

	try {
		// Check that user is attached to request
		if(!req.user){
			throw new Error("User missing from request");
		}
		
		const book = await getPhoto(photoId, req.user.id);
		res.send({ status: "success", data: book });

	} catch (err) {
		debug("Error when trying to get photo by id %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}

// Create a new photo
export const store = async (req: Request, res: Response) => {
	try {
		// Check that user is attached to request
		if(!req.user){
			throw new Error("User missing from request");
		}

		const validatedData: CreatePhotoData = matchedData(req, { includeOptionals: true });

		const photoData: CreatePhotoData = {
				title: validatedData.title,
				url: validatedData.url,
				comment: validatedData.comment,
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
