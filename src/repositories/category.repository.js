import { Category } from "../db/models/category.js";

export async function createCategory(categoryDetails) {
    try {

        const category = await Category.create({
            name : categoryDetails.name
        });

        if(!category) {
            throw new Error("Bad Request");
        }

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategories() {
    try {

        const categories = await Category.findAll();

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