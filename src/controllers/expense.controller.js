import { createExpenseService, deleteExpenseService, getExpensesByFilterService, getExpensesService, updateExpenseService } from "../services/expense.service.js";
import { getCustomDates } from "../utils/helpers/customDates.js";

export async function createExpenseHandler(req , res) {

    req.body.amount = Number(req.body.amount);

    console.log("user id : " , req.userId);

    const expense = await createExpenseService(req.body , req.userId);

    if(expense) {
        res.status(201).json({
            message : "Expense created successfully",
            data : expense,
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

export async function getExpensesHandler(req , res) {
    const expenses = await getExpensesService();

    console.log("user id : " , req.userId);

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

export async function getExpensesByFilterHandler(req , res) {

    const customDates = getCustomDates(req.query);

    console.log("user id : " , req.userId);

    const startDate = customDates.startDate;
    const endDate = customDates.endDate;

    console.log(startDate , endDate);
    console.log(typeof startDate , typeof endDate);

    const expenses = await getExpensesByFilterService(startDate , endDate);

    if(expenses) {

        res.status(200).json({
            message : "Expenses fecthed successfully",
            data : expenses,
            success : true
        });

    } else {

        res.status(500).json({
            message : "Internal server error",
            data : [],
            success : false
        });
    }
}

export async function updateExpenseHandler(req , res) {
    const expenseId = req.params.id;

    const expense = await updateExpenseService(expenseId , req.body);

    if(expense) {
        res.status(201).json({
            message : "Expense updated successfully",
            data : expense,
            success : true
        });
    } else {
        res.status(404).json({
            message : "Not Found Error",
            data : null,
            success : false
        });
    }
}

export async function deleteExpenseHandler(req , res) {
    const expenseId = req.params.id;

    const expense = await deleteExpenseService(expenseId);

    if(expense) {
        res.status(204).json({
            message : "Expense deleted successfully",
            data : null,
            success : true
        })
    } else {
        res.status(404).json({
            message : "Not Found Error",
            data : null,
            success : false
        });
    }
}