import express from "express";
import { serverConfig } from "./config/serverConfig.js";
const app = express();

function createServer() {
  app.listen(serverConfig.port, () => {
    console.log(`Server started on port ${serverConfig.port} 🎉`);
  });
}
createServer();
