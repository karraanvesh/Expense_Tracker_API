import { createUserRole, deleteUserRole, getUserRoles, updateUserRole } from "../repositories/user.role.repository.js";

export async function createUserRoleService(userRoleDetails) {
    try {
        const userRole = await createUserRole(userRoleDetails);

        return userRole;
    } catch (error) {
        console.log(error);
    }
}

export async function getUserRolesService() {
    try {
        const userRoles = await getUserRoles();

        return userRoles;
    } catch (error) {
        console.log(error);
    }
}

export async function updateUserRoleService(userId , roleId , userRoleFields) {
    try {
        const userRole = await updateUserRole(userId , roleId , userRoleFields);

        return userRole;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteUserRoleService(userId , roleId) {
    try {
        const result = await deleteUserRole(userId , roleId);

        return result;
    } catch (error) {
        console.log(error);
    }
}