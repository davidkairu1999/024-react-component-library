import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "lib",
    lib: {
      entry: "src/lib/index.tsx",
      formats: ["es"],
      fileName: "index",
      cssFileName: "styles",
    },
    rollupOptions: { external: ["react", "react-dom", "react/jsx-runtime"] },
  },
});
