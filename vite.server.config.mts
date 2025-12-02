import { defineConfig } from "vite";
import path from "path";

// https://vitejs.dev/config
export default defineConfig({
  build: {
    lib: {
      entry: "src/server.ts",
      formats: ["cjs"],
      fileName: "server",
    },
    rollupOptions: {
      external: [
        // Node.js built-ins
        "fs",
        "path",
        "fs/promises",
        "http",
        "https",
        "url",
        "child_process",
        // External dependencies that should not be bundled
        "express",
        "cors",
        "patchright",
        /^node:/,
      ],
    },
    target: "node18",
    ssr: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
