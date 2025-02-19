/** 
 * Album Service
 */

import prisma from "../prisma";
import { CreateAlbumData } from "../types/album_types";

// Get a users albums
export const getUserAlbums = (userId: number) => {
	return prisma.album.findMany({
		where: {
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