import { createCategory, deleteCategory, getCategories, hasRole, updateCategory } from "../repositories/category.repository.js";

export async function createCategoryService(categoryDetails , userId) {
    try {
        // User must be authenticated and has Admin role

        const isAdmin = await hasRole(userId , true);

        console.log(isAdmin);

        if(!isAdmin) {
            throw new Error("Unauthorized error");
        }

        const category = await createCategory(categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function getCategoriesService(userId) {
    try {
        // User must be authenticated and has either user or Admin role
        const hasAnyRole = await hasRole(userId);

        if(!hasAnyRole) {
            throw new Error("Unauthorized error");
        }

        const categories = await getCategories();

        return categories;
    } catch (error) {
        console.log(error);
    }
}

export async function updateCategoryService(id , categoryDetails , userId) {
    try {
        // User must be authenticated and has Admin role

        const isAdmin = await hasRole(userId , true);

        if(!isAdmin) {
            throw new Error("Unauthorized error");
        }

        const category = await updateCategory(id , categoryDetails);

        return category;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteCategoryService(id , userId) {
    try {
        // User must be authenticated and has Admin role

        const isAdmin = await hasRole(userId , true);

        if(!isAdmin) {
            throw new Error("Unauthorized error");
        }

        const result = await deleteCategory(id);

        return result;
    } catch (error) {
        console.log(error);
    }
}