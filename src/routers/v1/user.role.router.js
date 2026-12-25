import express from 'express';
import { createUserRoleHandler, deleteUserRoleHandler, getUserRolesHandler, updateUserRoleHandler } from '../../controllers/user.role.controller.js';
import { hasAdminRole, isAuthenticated } from '../../middlewares/authMiddleware.js';
import { validateUserRoleBody } from '../../middlewares/validateUserRoleReqBody.js';

const userRoleRouter = express.Router();

userRoleRouter.post('/' , validateUserRoleBody , isAuthenticated , hasAdminRole , createUserRoleHandler);

userRoleRouter.get('/' , isAuthenticated , hasAdminRole , getUserRolesHandler);

userRoleRouter.patch('/' ,isAuthenticated , hasAdminRole , updateUserRoleHandler);

userRoleRouter.delete('/' , isAuthenticated , hasAdminRole ,deleteUserRoleHandler);

export default userRoleRouter;