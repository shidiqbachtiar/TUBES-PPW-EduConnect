import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => {
  if (command === "build" && mode !== "development") {
    const { VITE_API_URL } = loadEnv(mode, process.cwd());
    const url = URL.parse(VITE_API_URL ?? "");
    if (!url || url.protocol !== "https:" || url.username || url.password ||
        url.search || url.hash || url.pathname.replace(/\/$/, "") !== "/api" ||
        /^(localhost|.*\.localhost|127\.|0\.0\.0\.0|\[::1\])/.test(url.hostname)) {
      throw new Error("Isi VITE_API_URL dengan URL HTTPS backend produksi yang berakhiran /api.");
    }
  }
  return { plugins: [react()] };
});
