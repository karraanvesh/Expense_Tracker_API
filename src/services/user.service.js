import { authConfig } from "../config/server.config.js";
import { getUserByEmail, signup } from "../repositories/user.repository.js";
import bcrypt from "bcrypt";
import { hashPassword } from "../utils/hashPassword.js";
import jwt from "jsonwebtoken";

export async function singupService(userCredentials) {
    try {

        const hashedPassword = await hashPassword(userCredentials.password);

        userCredentials.password = hashedPassword;

        const user = await signup(userCredentials);

        return user;

    } catch (error) {
        console.log(error);
    }
}

export async function signinService(email , password) {
    try {

        /**
         * 1. Check whether there exists an user with the email.
         * 2. Compare the hashed Password and plain passwords
         * 3. If passwords match , create a jwt token and return it.
         */

        const user = await getUserByEmail(email);

        if(!user) {
            throw new Error("Not Found Error");
        }

        const isValidPassword = await bcrypt.compare(password , user.password);

        console.log(isValidPassword);

        if(!isValidPassword) {
            throw new Error("Unauthenticated error")
        }

        const payload = {
            email  : user.email,
            userId : user.id
        };

        const secretKey = authConfig.SECRET_KEY;

        const token = jwt.sign(payload , secretKey , { algorithm : 'HS256' });

        return token;

    } catch (error) {
        console.log(error);
    }
}