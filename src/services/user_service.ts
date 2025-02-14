/** 
 * User Service
 */

import prisma from "../prisma";
import { RegisterUserData } from "../types/user_types";

// Get a user by email
export const getUserEmail = (email: string) => {
	return prisma.user.findUnique({
		where: {
			email,
		},
	});
}

// Create a user
export const createUser = (data: RegisterUserData) => {
	return prisma.user.create({
		data,
	});
}