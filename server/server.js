import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import musicRoutes from "./routes/musicRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      try {
        const url = new URL(origin);
        const isLocalhost =
          url.hostname === "localhost" || url.hostname === "127.0.0.1";
        if (isLocalhost) return cb(null, true);
        if (process.env.CLIENT_ORIGIN && origin === process.env.CLIENT_ORIGIN)
          return cb(null, true);
      } catch {
        // ignore
      }
      return cb(new Error("CORS blocked"), false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/music", musicRoutes);
app.use("/api", userRoutes);

app.use(notFound);
app.use(errorHandler);

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/moodswipe";

async function start() {
  try {
    await mongoose.connect(mongoUri);
    const server = app.listen(PORT, () => {
      console.log(`MoodSwipe API http://localhost:${PORT}`);
    });
    server.on("error", (err) => {
      if (err?.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use. Set PORT to a free port in server/.env (same file Vite reads for the /api proxy).`
        );
        process.exit(1);
      }
      throw err;
    });
  } catch (e) {
    console.error("Failed to start server:", e.message);
    process.exit(1);
  }
}

start();
