import express from 'express';
import { createExpenseHandler, deleteExpenseHandler, getExpensesByFilterHandler, getExpensesHandler, updateExpenseHandler } from '../../controllers/expense.controller.js';

const expenseRouter = express.Router();

expenseRouter.post('/' , createExpenseHandler);

expenseRouter.get('' , getExpensesByFilterHandler);

expenseRouter.patch('/:id' , updateExpenseHandler);

expenseRouter.delete('/:id' , deleteExpenseHandler);

export default expenseRouter;