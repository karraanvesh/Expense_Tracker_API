import { createCategory, deleteCategory, getCategories, hasRole, updateCategory } from "../repositories/category.repository.js";

export async function createCategoryService(categoryDetails) {
    try {
        const category = await createCategory(categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategoriesService() {
    try {
        const categories = await getCategories();

        return categories;
    } catch (error) {
        console.log(error);
    }
}

export async function updateCategoryService(id , categoryDetails) {
    try {
        const category = await updateCategory(id , categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteCategoryService(id) {
    try {

        const result = await deleteCategory(id);

        return result;
    } catch (error) {
        console.log(error);
    }
}