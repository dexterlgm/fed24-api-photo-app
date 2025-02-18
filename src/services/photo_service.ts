/**
 * Photo Service
 */

import prisma from "../prisma";
import { CreatePhotoData } from "../types/photo_types";

export const createPhoto = async (data: CreatePhotoData) => {
	return prisma.photo.create({
		data,
	});
}
