import { defineConfig } from "eslint/config";
import tsParser from "@typescript-eslint/parser";
import reactPlugin from "eslint-plugin-react";

export default defineConfig({
  files: ["**/*.{js,ts,jsx,tsx}"],
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      ecmaFeatures: { jsx: true },
    },
    globals: {
      browser: true,
      node: true,
      es2021: true,
    },
  },
  plugins: {
    react: reactPlugin,
  },
  rules: {
    "no-unused-vars": "warn",
    "no-console": "warn",
    "no-debugger": "error",
    "react/react-in-jsx-scope": "off",
  },
  settings: {
    react: { version: "detect" },
  },
});

