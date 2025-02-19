/** 
 * Album Service
 */

import prisma from "../prisma";
import { CreateAlbumData, UpdateAlbumData } from "../types/album_types";

// Get a users albums
export const getUserAlbums = (userId: number) => {
	return prisma.album.findMany({
		where: {
			userId: userId,
		},
	});
}

// Get album by ID
export const getAlbum = (albumId: number, userId: number) => {
	return prisma.album.findUniqueOrThrow({
		where: {
			id: albumId,
			userId: userId,
		},
	});
}

// Create an album
export const createAlbum = async (data: CreateAlbumData) => {
	return prisma.album.create({
		data,
	});
}

// Update an album
export const updateAlbum = async (albumId: number, userId: number, data: UpdateAlbumData) => {
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data,
	});
}
