import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
import dts from "vite-plugin-dts";
import VitePluginStyleInject from "vite-plugin-style-inject";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), dts(), VitePluginStyleInject()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/main.ts"),
      name: "jn-main",
      // the proper extensions will be added
      fileName: "jn-main",
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
