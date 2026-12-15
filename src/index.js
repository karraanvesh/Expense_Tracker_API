import express from 'express';
import serverConfig from './config/server.config.js';
import sequelize from './db/models/sequelize.js';
import v1Router from './routers/v1/index.js';
import v2Router from './routers/v2/index.js';

const app = express();
const PORT = serverConfig.PORT;

app.use(express.json());

app.use('/api/v1' , v1Router);
app.use('/api/v2' , v2Router);

app.listen(PORT , async () => {
    console.log(`Server started at PORT : ${PORT}`);

    try {
        await sequelize.authenticate();

        console.log(`Successfully connected to the database`);
    } catch (error) {
        console.log("Unable to connect to database " , error);
    }
    
});