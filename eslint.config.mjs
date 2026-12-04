import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
  {
    // src/core/ là luật chơi: TypeScript thuần, tất định theo seed.
    // Xem docs/implementation/architecture.md.
    files: ["src/core/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["react", "react/*", "react-dom", "react-dom/*", "next", "next/*", "pixi.js", "pixi.js/*", "@/app/*", "@/components/*", "@/lib/*", "node:*"],
              message: "src/core/ chỉ được import TypeScript thuần.",
            },
          ],
        },
      ],
      "no-restricted-properties": [
        "error",
        { object: "Math", property: "random", message: "Dùng RNG có seed trong src/core/rng.ts." },
        { object: "Date", property: "now", message: "Luật chơi không được đọc giờ hệ thống." },
      ],
      "no-restricted-globals": ["error", "window", "document", "localStorage", "sessionStorage", "fetch", "crypto", "navigator", "performance"],
    },
  },
]);
