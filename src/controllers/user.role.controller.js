import { createUserRoleService, deleteUserRoleService, getUserRolesService, updateUserRoleService } from "../services/user.role.service.js";

export async function createUserRoleHandler(req , res) {

    req.body.userId = Number(req.body.userId);
    req.body.roleId = Number(req.body.roleId);

    const userRole = await createUserRoleService(req.body);

    if(userRole) {
        res.status(201).json({
            message : "Role created successfully for the user",
            data : userRole,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Something went wrong",
            data : null,
            success : false
        });
    }
}

export async function getUserRolesHandler(req , res) {
    const userRoles = await getUserRolesService();

    if(userRoles) {
        res.status(200).json({
            message : "User roles fetched successfully",
            data : userRoles,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Something went wrong",
            data : null,
            success : false
        });
    }
}

export async function updateUserRoleHandler(req , res) {
    const userId = Number(req.query.userId);
    const roleId = Number(req.query.roleId);

    req.body.roleId = Number(req.body.roleId);

    const userRole = await updateUserRoleService(userId , roleId , req.body);

    if(userRole) {
        res.status(201).json({
            message : "Role updated successfully",
            data : userRole,
            success : true
        });
    } else {
        res.status(404).json({
            message : `User not found with given id : ${userId}`,
            data : null,
            success : false
        });
    }
}

export async function deleteUserRoleHandler(req , res) {
    const userId = Number(req.query.userId);
    const roleId = Number(req.query.roleId);

    const userRole = await deleteUserRoleService(userId , roleId);

    if(userRole) {
        res.status(204).json({
            message : "Role deleted successfully",
            data : null,
            success : true
        });
    } else {
        res.status(404).json({
            message : `User not found with given id : ${userId}`,
            data : null,
            success : false
        });
    }
}