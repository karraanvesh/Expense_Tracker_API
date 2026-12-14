import { signup } from "../repositories/user.repository.js";

export async function singupService(userCredentials) {
    try {
        const user = await signup(userCredentials);

        return user;
    } catch (error) {
        console.log(error);
    }
}