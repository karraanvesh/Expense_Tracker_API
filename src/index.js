import express from 'express';
import serverConfig from './config/server.config.js';
import sequelize from './db/models/sequelize.js';
import { User } from './db/models/user.js';


const app = express();
const PORT = serverConfig.PORT;

app.get('/expense' , (req , res) => {
    res.send(`Welcome to Expense tracket API Project`);
});

app.listen(PORT , async () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);

    try {
        await sequelize.authenticate();

        const user = await User.findByPk(2);

        await user.destroy();

        console.log(`User deleted successfully , `);


        console.log(`Successfully connected to the database`);
    } catch (error) {
        console.log("Unable to connect to database " , error);
    }
    
});