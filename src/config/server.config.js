import dotenv from 'dotenv';

function loadEnv() {
    console.log(`Env variables loaded`);

    // loads the environment variables from .env file into process.env
    dotenv.config();
}

loadEnv();

const serverConfig = {
    PORT : Number(process.env.PORT) || 8080
};

export default serverConfig;