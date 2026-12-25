import express from "express"
import userRouter from "./user.router.js";
import expenseRouter from "./expense.router.js";
import userRoleRouter from "./user.role.router.js";

const v1Router = express.Router();

v1Router.use('/user' , userRouter);

v1Router.use('/expense' , expenseRouter);

v1Router.use('/userrole' , userRoleRouter);

export default v1Router;