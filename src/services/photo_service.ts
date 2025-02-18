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

// Get photo by ID
export const getPhoto = (photoId: number, userId: number) => {
	return prisma.photo.findUniqueOrThrow({
		where: {
			id: photoId,
			userId: userId,
		},
		select: {
			id:	true,
			title: true,
			url: true,
			comment: true,
		},
	});
}

// Create a photo
export const createPhoto = async (data: CreatePhotoData) => {
	return prisma.photo.create({
		data,
	});
}
