import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize.js";

export class Category extends Model{

    static associate(models) {
        this.hasMany(models.Expense);
    }
}

Category.init({
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false
    },
    createdAt : {
        type : DataTypes.DATE,
        default : new Date()
    },
    updatedAt : {
        type : DataTypes.DATE,
        default : new Date()
    }
} , {
    tableName : "categories", // to map the Category JS class to the categories table in mysql db
    sequelize : sequelize, // configurable sequelize object to connect to the mysql db
    underscored : true, // automatically handles the snake case (createdAt in JS class -> converts to created_at)
    timestamps : true
});