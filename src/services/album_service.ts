/** 
 * Album Service
 */

import prisma from "../prisma";
import { CreateAlbumData } from "../types/album_types";

// Create an album
export const createAlbum = async (data: CreateAlbumData) => {
	return prisma.album.create({
		data,
	});
}