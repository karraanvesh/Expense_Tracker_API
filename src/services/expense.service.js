import { authConfig } from "../config/server.config.js";
import { createExpense, deleteExpense, getExpenseById, getExpenses, getExpensesByFilter, updateExpense } from "../repositories/expense.repository.js";
import jwt from "jsonwebtoken";
import { getUserByEmail } from "../repositories/user.repository.js";
import { getCategoryByName } from "../repositories/category.repository.js";

async function isAuthenticated(token) {
    try {

        /**
         * 1. We need to validate , whether the JWT Token passed to this function is a valid token or not.
         * 2. We can use jwt.verify(token , secretKey) which will give back the details of the payload ( using which we have 
         * created the token )
         * 3. Now , we have payload details ( email , id) .
         * 4. Check whether there exists any user in users table with the above email.
         * 5. If yes , than the user is a valid user of the website and JWT is not tampered or malformed.
         * 6. Or else , if the user does not exists , then the JWT Token is tampered or malformed.
         */

        const secretKey = authConfig.SECRET_KEY;

        const payloadDetails = jwt.verify(token , secretKey);

        if(!payloadDetails) {
            throw new Error("JWT Malformed or invalid token");
        }

        const email = payloadDetails.email;

        const user = await getUserByEmail(email);

        if(!user) {
            throw new Error("Unauthorized error");
        }

        return user;

    } catch (error) {
        console.log(error);
    }
}

function isAuthorized(userId , expenseUserId) {
    return (userId == expenseUserId);
}

export async function createExpenseService(token , expenseDetails) {
    try {

        // User must be authenticated 

        const user = await isAuthenticated(token);

        expenseDetails.userId = user.id;

        const category = await getCategoryByName(expenseDetails.categoryName);

        expenseDetails.categoryId = category.id;

        const expense = await createExpense(expenseDetails);

        return expense;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpensesService(token) {
    try {

        // User must be authenticated 

        const user = await isAuthenticated(token);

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

export async function updateExpenseService(token , id , expenseFields) {
    try {

        // User must be authenticated & authorized ( user must be the creater of the expense )
        const user = await isAuthenticated(token);

        const expense = await getExpenseById(id);

        const result = isAuthorized(user.id , expense.userId);

        if(!result) {
            throw new Error("Forbidden Error");
        }

        const updatedExpense = await updateExpense(id , expenseFields);

        return updatedExpense;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteExpenseService(token , id) {
    try {

        // User must be authenticated & authorized ( user must be the creater of the expense )

         const user = await isAuthenticated(token);

        const expense = await getExpenseById(id);

        const result = isAuthorized(user.id , expense.userId);

        if(!result) {
            throw new Error("Forbidden Error");
        }

        const isDeleted = await deleteExpense(id);

        return isDeleted;
    } catch (error) {
        console.log(error);
    }
}