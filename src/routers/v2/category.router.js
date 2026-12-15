import express from 'express';
import { createCategoryHandler, deleteCategoryHandler, getCategoriesHandler, updateCategoryHandler } from '../../controllers/category.controller.js';

const categoryRouter = express.Router();

categoryRouter.post('/' , createCategoryHandler);

categoryRouter.get('/' , getCategoriesHandler);

categoryRouter.patch('/:id' , updateCategoryHandler);

categoryRouter.delete('/:id' , deleteCategoryHandler);

export default categoryRouter;