import express from 'express';
import { createExpenseHandler, deleteExpenseHandler, getExpensesHandler, updateExpenseHandler } from '../../controllers/expense.controller.js';

const expenseRouter = express.Router();

expenseRouter.post('/' , createExpenseHandler);

expenseRouter.get('/' , getExpensesHandler);

expenseRouter.patch('/:id' , updateExpenseHandler);

expenseRouter.delete('/:id' , deleteExpenseHandler);

export default expenseRouter;