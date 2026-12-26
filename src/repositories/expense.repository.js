import { Expense } from "../db/models/expense.js";
import { Op } from "sequelize";

export async function createExpense(expenseDetails) {
    try {
        const expense = await Expense.create({
            name       : expenseDetails.name,
            amount     : expenseDetails.amount,
            userId     : expenseDetails.userId,
            categoryId : expenseDetails.categoryId
        });

        if(!expense) {
            throw new Error("Something went wrong");
        }

        return expense;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpenseById(id) {
    try {
        const expense = await Expense.findByPk(id);

        if(!expense) {
            throw new Error("Not Found Error");
        }

        return expense;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpenses() {
    try {
        const expenses = await Expense.findAll();

        if(!expenses) {
            throw new Error("Internal Server Error");
        }

        return expenses;
    } catch (error) {
        console.log(error);
    }
}

export async function getExpensesByFilter(startDate , endDate) {
    try {

        const expenses = await Expense.findAll({
            where : {
                createdAt : {
                    [Op.gte] : startDate,
                    [Op.lte] : endDate
                }
            }
        });

        return expenses;
    } catch (error) {
        console.log(error);
    }
}

export async function updateExpense(id , expenseFields) {
    try {
        const expense = await Expense.findByPk(id);

        if(!expense) {
            throw new Error("Not Found Error");
        }

        if(expenseFields.name) {
            expense.name = expenseFields.name;
        }

        if(expenseFields.amount) {
            expense.amount = expenseFields.amount;
        }

        await expense.save();

        return expense;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteExpense(id) {
    try {
        const expense = await Expense.findByPk(id);

        if(!expense) {
            throw new Error("Not Found Error");
        }

        await expense.destroy();

        return true;
    } catch (error) {
        console.log(error);
    }
}