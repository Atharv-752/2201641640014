import app from "./app.js";
import mongoose from "mongoose";
import "dotenv/config";
import http from "http";

const PORT = Number(process.env.PORT) || 8080;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shorturl";

let server;

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(" Database connected");

    server = http.createServer(app);
    server.listen(PORT, () => {
      console.log(`URL shortener listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

start();

async function shutdown(signal) {
  try {
    console.log(`${signal} received. Shutting down...`);
    await mongoose.connection.close();
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    process.exit(0);
  } catch (err) {
    console.error("Error during shutdown", err);
    process.exit(1);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
