/** 
 * Extend request type with AuthenticatedUser 
 */

import { AuthenticatedUser } from "../auth_types";

declare module "express-serve-static-core" {
    interface Request {
        user?: AuthenticatedUser
    }
}