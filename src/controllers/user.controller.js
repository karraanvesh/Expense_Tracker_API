import { singupService } from "../services/user.service.js";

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