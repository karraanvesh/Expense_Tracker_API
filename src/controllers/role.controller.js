import { createRoleService, deleteRoleService, getRolesService, updateRoleService } from "../services/role.service.js";

export async function createRoleHandler(req , res) {
    const role = await createRoleService(req.body);

    if(role) {
        res.status(201).json({
            message : "Role created successfully",
            data : role,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Something went wrong , Unable to create the role",
            data : null,
            success : false
        });
    }
}

export async function getRolesHandler(req , res) {
    const roles = await getRolesService();

    if(roles) {
        res.status(200).json({
            message : "Roles fetched successfully",
            data : roles,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Something went wrong , Unable to fetch roles",
            data : null,
            success : false
        });
    }
}

export async function updateRoleHandler(req , res) {
    const roleId = Number(req.params.id);

    const role = await updateRoleService(roleId , req.body);

    if(role) {
        res.status(201).json({
            message : "Role updated successfully",
            data : role,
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

export async function deleteRoleHandler(req , res) {
    const roleId = Number(req.params.id);

    const role = await deleteRoleService(roleId);

    if(role) {
        res.status(204).json({
            message : "Role deleted successfully",
            data : null,
            success : true
        });
    } else {
        res.status(500).json({
            message : "Something went wrong , unable to delete role",
            data : null,
            success : false
        });
    }
}