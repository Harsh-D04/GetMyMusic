import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function readServerPort() {
  const envPath = path.resolve(__dirname, "../server/.env");
  try {
    let raw = fs.readFileSync(envPath, "utf8");
    raw = raw.replace(/^\uFEFF/, "");
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*PORT\s*=\s*(\d+)\s*$/i);
      if (m) return Number(m[1]);
    }
  } catch {
    /* no server/.env */
  }
  return 5000;
}

export default defineConfig(({ mode }) => {
  const port = readServerPort();
  const apiTarget = `http://127.0.0.1:${port}`;
  const devApiBase = mode === "development" ? apiTarget : "";

  return {
    plugins: [
      react(),
      {
        name: "moodswipe-log-proxy",
        configureServer(server) {
          server.httpServer?.once("listening", () => {
            console.log(`[MoodSwipe] Dev API base: ${devApiBase || "(use VITE_API_URL)"}`);
            console.log(`[MoodSwipe] Vite /api proxy -> ${apiTarget}`);
          });
        },
      },
    ],
    define: {
      "import.meta.env.VITE_DEV_API": JSON.stringify(devApiBase),
    },
    server: {
      port: 5173,
      strictPort: false,
      proxy: {
        "/api": {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
