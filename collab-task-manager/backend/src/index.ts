import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";

import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import { initSocket } from "./sockets/socket";

dotenv.config();

const app = express();

// middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/health", (_, res) => {
  res.send("Server healthy");
});

// 🔥 IMPORTANT PART
const server = http.createServer(app);

// initialize socket.io
initSocket(server);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`🚀 Server + Socket running on port ${PORT}`);
});
