import { createRole, deleteRole, getRoles, updateRole } from "../repositories/role.repository.js";

export async function createRoleService(roleDetails) {
    try {
        const role = await createRole(roleDetails);

        return role;
    } catch (error) {
        console.log(error);
    }
}

export async function getRolesService() {
    try {
        const roles = await getRoles();

        return roles;
    } catch (error) {
        console.log(error);
    }
}

export async function updateRoleService(roleId , roleFields) {
    try {
        const role = await updateRole(roleId , roleFields);

        return role;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteRoleService(roleId) {
    try {
        const result = await deleteRole(roleId);

        return result;
    } catch (error) {
        console.log(error);
    }
}