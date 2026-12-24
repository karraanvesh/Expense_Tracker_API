import express from 'express';
import { createRoleHandler, deleteRoleHandler, getRolesHandler, updateRoleHandler } from '../../controllers/role.controller.js';
import { hasAdminRole, hasAnyRole, isAuthenticated } from '../../middlewares/authMiddleware.js';

const roleRouter = express.Router();

roleRouter.post('/' , isAuthenticated , hasAdminRole , createRoleHandler);

roleRouter.get('/' , isAuthenticated , hasAnyRole , getRolesHandler);

roleRouter.patch('/:id' , isAuthenticated , hasAdminRole ,updateRoleHandler);

roleRouter.delete('/:id' , isAuthenticated , hasAdminRole , deleteRoleHandler);

export default roleRouter;