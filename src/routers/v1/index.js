import express from "express"
import userRouter from "./user.router.js";
import expenseRouter from "./expense.router.js";

const v1Router = express.Router();

v1Router.use('/user' , userRouter);

v1Router.use('/expense' , expenseRouter);

export default v1Router;