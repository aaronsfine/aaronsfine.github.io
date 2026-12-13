import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The repo is named aaronsfine.github.io, so the site lives at the root ("/").
export default defineConfig({
  plugins: [react()],
  base: "/",
});
