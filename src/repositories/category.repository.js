import { Category } from "../db/models/category.js";
import { QueryTypes } from "sequelize";
import sequelize from "../db/models/sequelize.js";

export async function createCategory(categoryDetails) {
    try {

        const category = await Category.create({
            name : categoryDetails.name
        });

        if(!category) {
            throw new Error("Something went wrong");
        }

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategories() {
    try {

        const categories = await Category.findAll();

        if(!categories) {
            throw new Error("Something went wrong");
        }

        return categories;
    } catch (error) {
        console.log(error);
    }
}

export async function updateCategory(id , categoryDetails) {
    try {
        const category = await Category.findByPk(id);

        if(!category) {
            throw new Error("Not Found Error");
        }

        if(categoryDetails.id) {
            category.id = categoryDetails.id;
        }

        if(categoryDetails.name) {
            category.name = categoryDetails.name;
        }

        await category.save();

        return category;

    } catch (error) {
        console.log(error);
    }
}

export async function deleteCategory(id) {
    try {
        const category = await Category.findByPk(id);

        if(!category) {
            throw new Error("Not Found Error");
        }

        await category.destroy();

        return true;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategoryByName(name) {
    try {
        const category = await Category.findOne({
            where : {
                name : name
            }
        });

        if(!category) {
            throw new Error("Not Found Error");
        }

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function hasRole(userId , isAdmin) {
    try {

        const sql = `SELECT ROLES.NAME FROM USERS INNER JOIN USER_ROLES ON USERS.ID = USER_ROLES.USER_ID 
INNER JOIN ROLES ON USER_ROLES.ROLE_ID = ROLES.ID WHERE USERS.ID = :userId ;`;
        
        const roles = await sequelize.query(sql , {
            replacements: { userId },
            type: QueryTypes.SELECT
        });

        console.log(roles , "length : " , roles.length);

        if(roles.length == 0) {
            throw new Error("Unauthorized error");
        }

        if(isAdmin) {
            const adminRole = "ADMIN";

            const role = roles[0].NAME;

            console.log(role , adminRole);

            if(role == adminRole) return true;

            return false;
        }

        return true;
        
    } catch (error) {
        console.log(error);
    }
}