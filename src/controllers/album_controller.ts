/** 
 * Album controller
*/

import { Debug } from "@prisma/client/runtime/library";
import { matchedData, validationResult } from "express-validator";
import { Request, Response } from "express";
import { CreateAlbumData, UpdateAlbumData } from "../types/album_types";
import { addPhotoToAlbum, createAlbum, getAlbum, getUserAlbums, updateAlbum } from "../services/album_service";
import { handlePrismaError } from "../exceptions/prisma";
import { PhotoId } from "../types/photo_types";

// Debug
const debug = Debug("prisma-photoapp:album_controller");

// Get all albums
export const index = async (req: Request, res: Response) => {
    try {
        // Check that user is attached to request
        if(!req.user){
            throw new Error("User missing from request");
        }

        const albums = await getUserAlbums(req.user.id);

        res.send({ status: "success", data: albums });
    } catch(err) {
        debug("Error when trying to get user's albums: %O", err);
        const { status_code, body } = handlePrismaError(err);
        res.status(status_code).send(body);
    }
}

// Get a single album
export const show = async (req: Request, res: Response) => {
    const albumId = Number(req.params.albumId);
    if (!albumId) {
        res.status(400).send({ status: "fail", data: { message: "Invalid ID" }});
        return;
    }

    try {
        // Check that user is attached to request
        if(!req.user){
            throw new Error("User missing from request");
        }
        
        const photo = await getAlbum(albumId, req.user.id);
        res.send({ status: "success", data: photo });

    } catch (err) {
        debug("Error when trying to get album by id %O", err);
        const { status_code, body } = handlePrismaError(err);
        res.status(status_code).send(body);
    }
}

// Create a new album
export const store = async (req: Request, res: Response) => {
	const validationErrors = validationResult(req);
	if (!validationErrors.isEmpty()) {
		res.status(400).send({
			status: "fail",
			data: validationErrors.array(),
		});
		return;
	}

	// Check that user is attached to request
	if(!req.user){
		throw new Error("User missing from request");
	}

	const validatedData: CreateAlbumData = matchedData(req);

	const albumData: CreateAlbumData = {
		title: validatedData.title,
		userId: req.user.id,
	}

	try {
		const album = await createAlbum(albumData);
		res.status(201).send({ status: "success", data: album });

	} catch (err) {
		debug("Error when trying to create an Album: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}

// Update an album
export const update = async (req: Request, res: Response) => {
    const albumId = Number(req.params.albumId);
    if (!albumId) {
        res.status(400).send({ status: "fail", data: { message: "That is not a valid ID" }});
        return;
    }

    const validationErrors = validationResult(req);
    if (!validationErrors.isEmpty()) {
        res.status(400).send({
            status: "fail",
            data: validationErrors.array(),
        });
        return;
    }

    // Check that user is attached to request
    if(!req.user){
        throw new Error("User missing from request");
    }

    const validatedData: UpdateAlbumData = matchedData(req);

    try {
        const photo = await updateAlbum(albumId, req.user.id, validatedData);
        res.send({ status: "success", data: photo });

    } catch (err) {
        debug("Error when trying to update Album %O", err);
        const { status_code, body } = handlePrismaError(err);
        res.status(status_code).send(body);
    }
}

// Add a photo to an album
export const addPhoto = async (req: Request, res: Response) => {
	const albumId = Number(req.params.albumId);
	if (!albumId) {
		res.status(400).send({ status: "fail", data: { message: "That is not a valid ID" }});
		return;
	}

    const validationErrors = validationResult(req);
    if (!validationErrors.isEmpty()) {
        res.status(400).send({
            status: "fail",
            data: validationErrors.array(),
        });
        return;
    }

    // Check that user is attached to request
    if(!req.user){
        throw new Error("User missing from request");
    }

    const photoId: PhotoId = matchedData(req);

	try {
		const hejhej = await addPhotoToAlbum(albumId, photoId);
        debug(hejhej);
		res.status(201).send({ status: "success", data: null });

	} catch (err) {
		debug("Error when trying to add Photo to Album %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
}