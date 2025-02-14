/** 
 * Validation rules for User
 */

import { body } from "express-validator";
import { getUserEmail } from "../services/user_service"

// Check if email already exists
const emailExists = async (email: string) => {
    const userExists = await getUserEmail(email);

    if(userExists){
        throw new Error("A user with this email already exists");
    }
} 

// Requirements for registering new user
export const registerUserRules = [
    // Email requirements
    body("email")
        .trim()
        .isEmail()
        .withMessage("Invalid Email").bail()
        .custom(emailExists),

    // Password requirements
    body("password")
        .isString().withMessage("Password has to be a string")
        .isLength({min: 6}).withMessage("Password less than 6 chars long"),

    // First name requirements
    body("first_name")
        .trim()
        .isString().withMessage("First name has to be a string")
        .isLength({min: 3}).withMessage("First name less than 3 chars long"),

    // Last name requirements
    body("last_name")
        .trim()
        .isString().withMessage("Last name has to be a string")
        .isLength({min: 3}).withMessage("Last name less than 3 chars long"),
]