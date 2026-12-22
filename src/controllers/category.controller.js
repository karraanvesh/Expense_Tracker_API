import { createCategoryService, deleteCategoryService, getCategoriesService, updateCategoryService } from "../services/category.service.js";

export async function createCategoryHandler(req , res) {
    const category = await createCategoryService(req.body , req.userId);

    if(category) {
        res.status(201).json({
            message : "Category created successfully",
            data : category,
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

export async function getCategoriesHandler(req , res) {
    const categories = await getCategoriesService(req.userId);

    const noOfCategories = categories.length;

    if(noOfCategories > 0) {
        res.status(200).json({
            message : "Categories fetched successfully",
            data : categories,
            success : true
        });
    } else if(noOfCategories == 0) {
        res.status(200).json({
            message : "No categories found",
            data : null,
            success : true
        });
    } else {
        res.status(400).json({
            message : "No categories found",
            data : null,
            success : true
        });
    }
}

export async function updateCategoryHandler(req , res) {
    const categoryId = Number(req.params.id);

    const category = await updateCategoryService(categoryId , req.body , req.userId);

    if(category) {
        res.status(201).json({
            message : "Category successfully updated",
            data : category,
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

export async function deleteCategoryHandler(req , res) {
    const categoryId = Number(req.params.id);

    const result = await deleteCategoryService(categoryId , req.userId);

    if(result) {
        res.status(204).json({
            message : "Category deleted successfully",
            data : null,
            success : true
        });
    } else {
        res.status(404).json({
            message : "Category Not Found",
            data : null,
            success : false
        });
    }
}