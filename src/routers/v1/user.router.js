import express from "express";
import { signinHandler, signupHandler } from "../../controllers/user.controller.js";
import { signinMiddleware, signupMiddleware } from "../../middlewares/validateUserRequestBody.js";

const userRouter = express.Router();

userRouter.post('/signup' , signupMiddleware , signupHandler);

userRouter.post('/signin' , signinMiddleware ,  signinHandler);

export default userRouter;