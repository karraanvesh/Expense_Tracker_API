import { DataTypes, Model } from "sequelize";
import sequelize from "./sequelize.js";
import { User } from "./user.js";
import { Category } from "./category.js";

export class Expense extends Model {
    static associate(models) {

        this.belongsTo(models.User , {
            foreignKey : 'userId',
            onDelete   : 'CASCADE',
            onUpdate   : 'CASCADE'
        });

        this.belongsTo(models.Category , {
            foreignKey : 'categoryId',
            onDelete   : 'SET NULL',
            onUpdate   : 'CASCADE'
        });
    }
};

Expense.init({
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true,
        allowNull : false
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false
    },
    amount : {
        type : DataTypes.DECIMAL,
        allowNull : false
    },
    userId : {
        type : DataTypes.INTEGER,
        allowNull : false,
        references : {
            model: User,
            key : 'id'
        }
    },
    categoryId : {
        type : DataTypes.INTEGER,
        allowNull: false,
        references : {
            model : Category,
            key : 'id'
        }
    },
    createdAt : {
        type : DataTypes.DATE,
        default: new Date()
    },
    updatedAt : {
        type : DataTypes.DATE,
        default : new Date()
    }
} , {
    tableName : "expenses", // maps the expenses Model to the mysql expenses table
    sequelize : sequelize, // configurable obj to connect to the db
    underscored : true , // automatically handles the snake case (createdAt -> created_at)
    timestamps : true
});