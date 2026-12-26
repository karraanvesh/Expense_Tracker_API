import { authConfig } from "../config/server.config.js";
import jwt from "jsonwebtoken";
import { getUserByEmail } from "../repositories/user.repository.js";
import { hasRole } from "../repositories/category.repository.js";
import { getExpenseById } from "../repositories/expense.repository.js";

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

    try {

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
            throw new Error("JWT Malformed");
        }

        console.log(payloadDetails);

        const email = payloadDetails.email;

        const user = await getUserByEmail(email);

        console.log(user);

        if(!user) {
            throw new Error("Unautheticated error");
        } else {
            req.userId = user.id;
        }

        next();
        
    } catch (error) {

        res.status(401).json({
            message : error.name,
            data : null,
            success : false
        });
    }

    
}

export async function isAuthorized(req , res , next) {
    try {
        const userId    = req.userId;
        const expenseId = Number(req.params.id);

        const expense = await getExpenseById(expenseId);

        if(userId == expense.userId) {
            next();
        } else {
            throw new Error("Forbidden error , user is not authorized");
        }
    } catch (error) {
        res.status(403).json({
            message : "Forbidden error , User is not authorized to perform this operation",
            data : [],
            success : false
        })
    }
}

export async function hasAnyRole(req , res , next) {
    try {
        const role = await hasRole(req.userId);

        if(role) {
            next();
        } else {
            throw Error("Forbidden error");
        }
    } catch (error) {
        res.status(403).json({
            message : "Forbidden error , user should have ADMIN role",
            data : null,
            success : false
        })
    }
}

export async function hasAdminRole(req , res , next) {
    try {
        const adminRole = await hasRole(req.userId , true);

        if(adminRole) {
            next();
        } else {
            throw Error("Forbidden error");
        }
    } catch (error) {
        res.status(403).json({
            message : "Forbidden error , user should have ADMIN role",
            data : null,
            success : false
        })
    }
}