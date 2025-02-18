/* 
 * Photo types
 */

import { Photo } from "@prisma/client";

export type CreatePhotoData = Omit<Photo, "id">;
