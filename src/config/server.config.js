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

export const dbConfig = {
    DB_USER     : process.env.DB_USER     || "root",
    DB_PASSWORD : process.env.DB_PASSWORD || "undefined",
    DB_HOST     : process.env.DB_HOST     || "localhost",
    DB_NAME     : process.env.DB_NAME     || "undefined"
};

export const authConfig = {
    SALT_ROUNDS : Number(process.env.SALT_ROUNDS) || 11,
    SECRET_KEY  : process.env.SECRET_KEY || "undefined"
};

export default serverConfig;