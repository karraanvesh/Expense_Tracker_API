import { DataTypes , Model } from "sequelize";
import sequelize from "./sequelize.js";

export class User extends Model {
    static associate(models) {
        
        this.hasMany(models.Expense);

    }
}

User.init({
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    } , 
    name : {
        type : DataTypes.STRING,
        allowNull : false
    },
    email : {
        type : DataTypes.STRING,
        allowNull : false,
        unique : true
    },
    password : {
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
    tableName : "users", // maps the js user class to mysql users table
    sequelize : sequelize, // configured sequelize object , to connect to the mysql db
    underscored : true, // automatically handles the snake case ( createdAt -> created_at )
    timestamps : true 
});