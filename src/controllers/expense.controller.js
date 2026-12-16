import { createExpenseService, deleteExpenseService, getExpensesService, updateExpenseService } from "../services/expense.service.js";

export async function createExpenseHandler(req , res) {

    req.body.amount = Number(req.body.amount);

    const expense = await createExpenseService(req.headers.token , req.body);

    if(expense) {
        res.status(201).json({
            message : "Expense created successfully",
            data : expense,
            success : true
        });
    } else {
        res.status(400).json({
            message : "Bad Request",
            data : null,
            success : false
        });
    }
}

export async function getExpensesHandler(req , res) {
    const expenses = await getExpensesService(req.headers.token);

    if(expenses) {
        res.status(200).json({
            message : "Expenses fetched successfully",
            data : expenses,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Internal server error",
            data : null,
            success : false
        });
    }
}

export async function updateExpenseHandler(req , res) {
    const expenseId = req.params.id;
    const expense = await updateExpenseService(req.headers.token , expenseId , req.body);

    if(expense) {
        res.status(201).json({
            message : "Expense updated successfully",
            data : expense,
            success : true
        });
    } else {
        res.status(403).json({
            message : "Forbidden Error",
            data : null,
            success : false
        });
    }
}

export async function deleteExpenseHandler(req , res) {
    const expenseId = req.params.id;

    const expense = await deleteExpenseService(req.headers.token , expenseId);

    if(expense) {
        res.status(204).json({
            message : "Expense deleted successfully",
            data : null,
            success : true
        })
    } else {
        res.status(403).json({
            message : "Forbidden error",
            data : null,
            success : false
        });
    }
}