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
         * Implementation steps : 
         * 
         * 1. Check whether there exists an user with the email.
         * 2. Compare the hashed Password and plain passwords
         * 3. If passwords match , create a jwt token and return it.
         */

        // 1. Check whether there exists an user with the email.
        const user = await getUserByEmail(email);

        /**
         * If we are unable to find the user with the given email , then the 
         * user is not registered in our platform . Hence , throwing 
         * user Not Found Error 
         */
        if(!user) {
            throw new Error("Not Found Error");
        }

        /**
         * If user exists , then compare the plain password and hashed password using the bcrypt 
         * library compare function ( this function expects plain and hashed passwords , if the
         * plain password is the encrypted version of the hashed password , compare function returns 
         * true or else false )
         */

        const isValidPassword = await bcrypt.compare(password , user.password);

        /**
         * If plain password does not match with the hashed password , then the user is registered in
         * our platform but provided a wrong password . Hence , we are throwing an authentication error
         */

        if(!isValidPassword) {
            throw new Error("Unauthenticated error")
        }

        const payload = {
            email  : user.email,
            userId : user.id
        };

        const secretKey = authConfig.SECRET_KEY;

        /**
         * If the passwords match , then using the secretKey and payload we are creating a brand new 
         * JWT Token using jwt.sign() -> it expectes payload , secretKey and algorithm (which algoeithm to use 
         * to create the JWT Token) )
         */

        const token = jwt.sign(payload , secretKey , { algorithm : 'HS256' });

        return token;

    } catch (error) {
        console.log(error);
    }
}