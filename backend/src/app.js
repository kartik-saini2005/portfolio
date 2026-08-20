import express from "express";
import morgan from "morgan";
import cors from "cors";
import contentRoutes from "./routes/contentRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

export function createApp() {
  const app = express();

  const corsOrigins =
    process.env.CORS_ORIGINS?.split(",").map((o) => o.trim()) || ["*"];

  app.use(
    cors({
      origin: corsOrigins,
    })
  );
  app.use(express.json({ limit: "1mb" }));

  if (process.env.NODE_ENV !== "production") {
    app.use(morgan("dev"));
  }

  app.get("/", (_req, res) => {
    res.json({
      message:
        "API is running. Try GET /api/health, GET /api/content, or POST /api/contact",
    });
  });

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/content", contentRoutes);
  app.use("/api/contact", contactRoutes);

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  });

  return app;
}

