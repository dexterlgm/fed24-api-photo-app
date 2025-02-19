/** 
 * Validation rules for albums
 */

import { body, CustomValidator } from "express-validator";
import { getPhoto } from "../services/photo_service";
import { Request } from "express";
import { albumExistsCheck, albumHasPhotoCheck } from "../services/album_service";

const photoAlbumAddCheck: CustomValidator = async (photoId: number, {req}) => {
	const request = req as Request;

	if(!request.user){
		throw new Error("User is not attached to the request");
	}
	
	// Check that the user has a photo with that ID
	const photoExists = await getPhoto(Number(photoId), request.user.id);
	if(!photoExists){
		throw new Error("You do not have a photo with this ID");
	}

	// Check if the user has an album with that ID
	const albumExists = await albumExistsCheck(Number(request.params.albumId), request.user.id)
	if(!albumExists){
		throw new Error("You do not have an album with this ID");
	}

	// Check if the album already has that photo in it
	const albumHasPhoto = await albumHasPhotoCheck(Number(request.params.albumId), photoId)
	if(albumHasPhoto){
		throw new Error("A photo with this ID already exists on that album")
	}
} 


export const createOrUpdateAlbumRules = [
	body("title")
		.isString().withMessage("Title has to be a string").bail()
		.trim().isLength({ min: 3, max: 191 }).withMessage("title has to be 3-191 chars"),
];

export const addPhotoToAlbumRules = [
	body("id")
		.isInt().withMessage("ID has to be an integer").bail()
		.custom(photoAlbumAddCheck)
]