import { Model, DataTypes } from "sequelize";
import sequelize from "./sequelize.js";

export class Role extends Model {
    
}

Role.init({
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,
        unique : true
    },
    description : {
        type : DataTypes.TEXT,
        allowNull : false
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
    tableName : 'roles',
    sequelize : sequelize,
    underscored : true, // automatically handles the snakecase createdAt -> created_at
    timestamps : true
});