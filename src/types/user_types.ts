/** 
 * User types
 */

import { User } from "@prisma/client";

export type UserId = Pick<User, "id">;

export type RegisterUserData = Omit<User, "id">;

export type RegisterUserResponse = Omit<RegisterUserData, "password">;