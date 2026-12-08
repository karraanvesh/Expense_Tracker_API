import express from 'express'; // importing express 
import serverConfig from './config/server.config.js';

/**
 * express gives us a function ( express ) , by calling this function 
 * it will create a brand new express server object and returns it
 */
const app = express();
const PORT = serverConfig.PORT;

/**
 * If a Request made from the client ending with /expense then the 
 * corresponding callback will be executed and we are sending the response 
 */
app.get('/expense' , (req , res) => {
    res.send(`Welcome to Expense tracket API Project`);
});

/**
 * For a express server to run it needs PORT , app.listen() will help us 
 * to attach a PORT and tells the server in which PORT it should start listening 
 * to the requests .
 * 
 * If the server is able to start in the given PORT successfully , then the corresponding
 * callback will be called and prints Server started at PORT : {defined in .env file}
 */
app.listen(PORT , () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);
});