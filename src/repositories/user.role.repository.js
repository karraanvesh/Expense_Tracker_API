import { UserRole } from "../db/models/user.role.js";

export async function createUserRole(userRoleDetails) {
    try {

        console.log(userRoleDetails);

        const userRole = await UserRole.create({
            userId : userRoleDetails.userId,
            roleId : userRoleDetails.roleId
        });

        if(!userRole) {
            throw new Error("Something went wrong , unable to create row in user_roles table");
        }

        return userRole;
    } catch (error) {
        console.log(error);   
    }
}

export async function getUserRoles() {
    try {

        const userRoles = await UserRole.findAll();

        return userRoles;
    } catch (error) {
        console.log(error);
    }
}

export async function updateUserRole(userId , roleId , userRoleFields) {
    try {
        const userRole = await UserRole.update(
            {
                userId : userId,
                roleId : userRoleFields.roleId
            },
            {
                where : {
                    userId : userId,
                    roleId : roleId
                }
            }
        );

        if(!userRole) {
            throw new Error("Not Found Error");
        }

        const updateUserRole = await UserRole.findOne({
            where : {
                userId : userId,
                roleId : userRoleFields.roleId
            }
        });

        return updateUserRole;

    } catch (error) {
        console.log(error);
    }
}

export async function deleteUserRole(userId , roleId) {
    try {
        const userRole = await UserRole.findOne({
            where : {
                userId : userId,
                roleId : roleId
            }
        });

        if(!userRole) {
            throw new Error("Not Found Error");
        }

        await userRole.destroy();

        return true;
    } catch (error) {
        console.log(error);
    }
}