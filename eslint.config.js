// Lint rules for the Dukkan case. Run with: npx eslint .
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/**", "week*/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Codes and tokens are worth money: Math.random is predictable.
    files: ["src/**/*.ts"],
    ignores: ["src/**/*.test.ts"],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "Math",
          property: "random",
          message: "Math.random is predictable. Use crypto.randomInt or crypto.randomUUID for codes and tokens.",
        },
      ],
    },
  }
);
