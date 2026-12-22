import { createCategory, deleteCategory, getCategories, updateCategory } from "../repositories/category.repository.js";

export async function createCategoryService(categoryDetails) {
    try {
        // User must be authenticated and has Admin role
        const category = await createCategory(categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategoriesService() {
    try {
        // User must be authenticated and has either user or Admin role
        const categories = await getCategories();

        return categories;
    } catch (error) {
        console.log(error);
    }
}

export async function updateCategoryService(id , categoryDetails) {
    try {
        // User must be authenticated and has Admin role
        const category = await updateCategory(id , categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteCategoryService(id) {
    try {
        // User must be authenticated and has Admin role
        const result = await deleteCategory(id);

        return result;
    } catch (error) {
        console.log(error);
    }
}