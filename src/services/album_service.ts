/** 
 * Album Service
 */

import prisma from "../prisma";
import { CreateAlbumData, UpdateAlbumData } from "../types/album_types";
import { PhotoId } from "../types/photo_types";

// Check if an album exists
export const albumExistsCheck = (albumId: number, userId: number) => {
    return prisma.album.findUnique({
        where: { 
            id: albumId, 
            userId: userId
        },
    })
};

// Check if a photo already exists in an album
export const albumHasPhotoCheck = (albumId: number, photoId: number) => {
    return prisma.album.findUnique({
        where: { 
            id: albumId, 
            photos: {
                some: {
                    id: photoId,
                }
            },
        },
    })
};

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
		include: {
			photos: true,
		}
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

// Add a photo to an album
export const addPhotoToAlbum = async (albumId: number, photoId: PhotoId) => {
	return prisma.album.update({
		where: {
			id: albumId,
		},
		data: {
			photos: {
				connect: photoId,
			},
		},
	});
}