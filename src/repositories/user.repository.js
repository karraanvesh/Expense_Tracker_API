import { User } from "../db/models/user.js";

export async function signup(userCredentials) {
    try {

        const user = await User.create({
            name     : userCredentials.name,
            email    : userCredentials.email,
            password : userCredentials.password 
        });

        if(!user) {
            throw new Error("Something went wrong");
        }

        console.log("User created succesfully");

        return user;

    } catch (error) {
        throw new Error(`${error.errors[0].message}`);
    }
}

export async function getUserByEmail(email) {
    try {

        console.log(email);

        const user = await User.findOne({
            where: {
                email : email
            }
        });

        if(!user) {
            throw new Error("Not Found Error");
        }

        return user;

    } catch (error) {
        console.log(error);
    }
}