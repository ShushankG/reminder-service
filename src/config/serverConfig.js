import dotenv  from "dotenv";
dotenv.config();

export const serverConfig={
    port:process.env.PORT,
    email:process.env.EMAIL,
    appPassword:process.env.GMAIL_APP_PASSWORD,
    password:process.env.DB_PASSWORD,
    dbName:process.env.DB_NAME,
    dbUser:process.env.DB_USER,
    host:process.env.DB_HOST,
    dbPort:process.env.DB_PORT

}
