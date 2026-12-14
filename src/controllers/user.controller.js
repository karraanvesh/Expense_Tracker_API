import { signinService, singupService } from "../services/user.service.js";

export async function signupHandler(req , res) {

    const user = await singupService(req.body);

    if(user) {
        res.status(201).json({
            message : "User created successfully",
            data : user,
            success : true
        });
    } else {
        res.status(400).json({
            message : "Unable to create user",
            data : null,
            success : false
        })
    } 
}

export async function signinHandler(req , res) {
    const email = req.body.email;
    const password = req.body.password;

    const token = await signinService(email , password);

    if(token) {
        res.status(201).json({
            message : "Successfully signed in , JWT Token created",
            data    : token,
            success : true
        })
    } else {
        res.status(400).json({
            message : "Authentication error , Invalid email or passsword",
            data : null,
            success : false
        });
    }
}