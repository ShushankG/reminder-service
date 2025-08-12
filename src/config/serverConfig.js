import dotenv  from "dotenv";
dotenv.config();

export const serverConfig={
    port:process.env.PORT,
    email:process.env.EMAIL,
    appPassword:process.env.GMAIL_APP_PASSWORD
}
