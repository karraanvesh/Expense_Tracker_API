import { authConfig } from "../config/server.config.js";
import jwt from "jsonwebtoken";
import { getUserByEmail } from "../repositories/user.repository.js";

export async function isAuthenticated(req , res , next) {

    /**
     * 1. We need to validate , whether the JWT Token passed to this function is a valid token or not.
     * 2. We can use jwt.verify(token , secretKey) which will give back the details of the payload ( using which we have 
     * created the token )
     * 3. Now , we have payload details ( email , id) .
     * 4. Check whether there exists any user in users table with the above email.
     * 5. If yes , than the user is a valid user of the website and JWT is not tampered or malformed.
     * 6. Or else , if the user does not exists , then the JWT Token is tampered or malformed.
     */

    const token = req.headers.token;

    if(!token) {
        res.status(400).json({
            message : "Token is required",
            data : null,
            success : false
        });
    }

    const secretKey = authConfig.SECRET_KEY;

    const payloadDetails = jwt.verify(token , secretKey);

    if(!payloadDetails) {
        res.status(403).json({
            message : "JWT Malformed",
            data : null,
            success : false
        });
    }

    console.log(payloadDetails);

    const email = payloadDetails.email;

    const user = await getUserByEmail(email);

    if(!user) {
        res.status(401).json({
            message : "User is  Unauthenticated",
            data : null,
            success : false
        });
    }

    req.userId = user.id;

    next();
}