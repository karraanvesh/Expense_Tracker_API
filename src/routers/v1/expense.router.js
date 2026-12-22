import express from 'express';
import { createExpenseHandler, deleteExpenseHandler, getExpensesByFilterHandler, getExpensesHandler, updateExpenseHandler } from '../../controllers/expense.controller.js';
import { isAuthenticated } from '../../middlewares/authMiddleware.js';

const expenseRouter = express.Router();

expenseRouter.post('/' , isAuthenticated , createExpenseHandler);

expenseRouter.get('' , isAuthenticated , getExpensesHandler);

expenseRouter.patch('/:id' , isAuthenticated , updateExpenseHandler);

expenseRouter.delete('/:id' , isAuthenticated ,  deleteExpenseHandler);

export default expenseRouter;