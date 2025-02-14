/** 
 * User types
 */

import { User } from "@prisma/client";

export type RegisterUserData = Omit<User, "id">;

export type RegisterUserResponse = Omit<RegisterUserData, "password">;