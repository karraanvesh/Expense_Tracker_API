import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize.js";
import { User } from "./user.js";
import { Role } from "./role.js";

export class UserRole extends Model {

    static associate(models) {

        models.User.belongsToMany(models.Role , {
            through: 'user_roles',
            foreignKey : 'userId',
            otherKey : 'roleId',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        });

        models.Role.belongsToMany(models.User , {
            through : 'user_roles',
            foreignKey : 'roleId',
            otherKey : 'userId',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        });

    }
}

UserRole.init({
    userId : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        allowNull : false,
        references : {
            model : User,
            key : 'id'
        }
    },
    roleId : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        allowNull : false,
        references : {
            model : Role,
            key : 'id'
        }
    },
    createdAt : {
        type : DataTypes.DATE,
        defaultValue : new Date()
    },
    updatedAt : {
        type : DataTypes.DATE,
        defaultValue : new Date()
    }
} , {
    tableName : 'user_roles',
    sequelize : sequelize,
    underscored : true,
    timestamps : true,
});