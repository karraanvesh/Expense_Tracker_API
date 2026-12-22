import express from 'express';
import { createCategoryHandler, deleteCategoryHandler, getCategoriesHandler, updateCategoryHandler } from '../../controllers/category.controller.js';
import { isAuthenticated } from '../../middlewares/authMiddleware.js';

const categoryRouter = express.Router();

categoryRouter.post('/' , isAuthenticated , createCategoryHandler);

categoryRouter.get('/' , isAuthenticated , getCategoriesHandler);

categoryRouter.patch('/:id' , isAuthenticated , updateCategoryHandler);

categoryRouter.delete('/:id' , isAuthenticated , deleteCategoryHandler);

export default categoryRouter;