import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { serverConfig } from "./serverConfig.js";
export const connection = mysql.createPool({
  host: serverConfig.host,
  port: serverConfig.dbPort,
  user: serverConfig.dbUser,
  password: serverConfig.password,
  database: serverConfig.dbName,
  connectionLimit: 10,
});
const db = drizzle(connection);
export { db };
