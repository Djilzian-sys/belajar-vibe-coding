import { Elysia } from "elysia";

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .get("/", () => ({
    name: "belajar-vibe-coding",
    status: "ok",
    message: "ElysiaJS backend is running",
  }))
  .get("/health", () => ({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  }))
  .listen(port);

console.log(`Server running at http://localhost:${app.server?.port ?? port}`);
