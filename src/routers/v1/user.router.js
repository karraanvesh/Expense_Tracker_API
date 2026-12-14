import express from "express";
import { signupHandler } from "../../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.post('/signup' , signupHandler);

export default userRouter;