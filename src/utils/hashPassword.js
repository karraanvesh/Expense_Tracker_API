import bcrypt, { hash } from "bcrypt";
import { authConfig } from "../config/server.config.js";

export async function hashPassword(plainPassword) {
    try {

        const saltRounds = authConfig.SALT_ROUNDS;
        
        const hashedPassword = await bcrypt.hash(plainPassword , saltRounds);

        return hashedPassword;

    } catch (error) {
        console.log(error);
    }
}