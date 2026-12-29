import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT) || 5000;

async function start() {
  await connectDatabase();

  const server = app.listen(port, () => {
    console.log(`FocusFlow server listening on http://localhost:${port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received; shutting down gracefully`);
    server.close(async () => {
      await import("mongoose").then(({ default: mongoose }) => mongoose.disconnect());
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});
