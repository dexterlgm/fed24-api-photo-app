/**
 * Photo Service
 */

import prisma from "../prisma";
import { CreatePhotoData } from "../types/photo_types";

// Get a users photos
export const getUserPhotos = (userId: number) => {
	return prisma.photo.findMany({
		where: {
			userId: userId,
		},
		select: {
			id: true,
			title: true,
			url: true,
			comment: true
		}
	});
}

// Create a photo
export const createPhoto = async (data: CreatePhotoData) => {
	return prisma.photo.create({
		data,
	});
}
