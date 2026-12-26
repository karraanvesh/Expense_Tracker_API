import express from 'express';
import { createCategoryHandler, deleteCategoryHandler, getCategoriesHandler, updateCategoryHandler } from '../../controllers/category.controller.js';
import { isAuthenticated } from '../../middlewares/authMiddleware.js';
import { validateCategoryReqBody } from '../../middlewares/validateCategoryRequestBody.js';

const categoryRouter = express.Router();

categoryRouter.post('/' , validateCategoryReqBody , isAuthenticated , createCategoryHandler);

categoryRouter.get('/' , isAuthenticated , getCategoriesHandler);

categoryRouter.patch('/:id' , isAuthenticated , updateCategoryHandler);

categoryRouter.delete('/:id' , isAuthenticated , deleteCategoryHandler);

export default categoryRouter;