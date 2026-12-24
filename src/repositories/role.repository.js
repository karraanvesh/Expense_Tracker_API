import { Role } from "../db/models/role.js";

export async function createRole(roleDetails) {
    try {

        const role = await Role.create({
            name : roleDetails.name,
            description : roleDetails.description
        });

        if(!role) {
            throw new Error("Something went wrong , Unable to create role");
        }

        return role;
    } catch (error) {
        console.log(error);
    }
}

export async function getRoles() {
    try {
        const roles = await Role.findAll();

        return roles;
    } catch (error) {
        console.log(error);
    }
}

export async function updateRole(roleId , roleFields) {
    try {
        const role = await Role.findByPk(roleId);

        if(!role) {
            throw new Error(`Not Found error , Unable to find role with id : ${roleId}`);
        }

        if(roleFields.name) {
            role.name = roleFields.name;
        }

        if(roleFields.description) {
            role.description = roleFields.description;
        }

        await role.save();

        return role;
    } catch (error) {
        console.log(error);
    }
}

export async function deleteRole(roleId) {
    try {
        const role = await Role.findByPk(roleId);

        let result = false;

        if(!role) {
            throw new Error(`Not Found Error , Unable to find the role with id : ${roleId}`);
        }

        await role.destroy();

        result = true;

        return result;
    } catch (error) {
        console.log(error);
    }
}