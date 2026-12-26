import { createExpense, deleteExpense, getExpenseById, getExpenses, getExpensesByFilter, updateExpense } from "../repositories/expense.repository.js";
import { getCategoryByName } from "../repositories/category.repository.js";

function isAuthorized(userId , expenseUserId) {
    return (userId == expenseUserId);
}

export async function createExpenseService(expenseDetails , userId) {
    try {

        // User must be authenticated 

        expenseDetails.userId = userId;

        const category = await getCategoryByName(expenseDetails.categoryName);

        expenseDetails.categoryId = category.id;

        const expense = await createExpense(expenseDetails);

        return expense;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpensesService() {
    try {

        // User must be authenticated 

        const expenses = await getExpenses();

        return expenses;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpensesByFilterService(startDate , endDate) {
    try {
        const expenses = await getExpensesByFilter(startDate , endDate);

        return expenses;
    } catch (error) {
        console.log(error);
    }
}

export async function updateExpenseService(expenseId , expenseFields) {
    try {

        // User must be authenticated & authorized ( user must be the creater of the expense )

        const updatedExpense = await updateExpense(expenseId , expenseFields);

        return updatedExpense;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteExpenseService(expenseId) {
    try {

        // User must be authenticated & authorized ( user must be the creater of the expense )

        const isDeleted = await deleteExpense(expenseId);

        return isDeleted;
    } catch (error) {
        console.log(error);
    }
}