import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
  test: {
    include: [process.env.NETWORK ? "tests/unit/**/*.network.test.ts" : "tests/unit/**/*.test.ts"],
    exclude: process.env.NETWORK ? [] : ["tests/unit/**/*.network.test.ts", "node_modules/**"],
    environment: "node",
  },
});
