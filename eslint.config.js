// eslint.config.js
import tseslint from "typescript-eslint";
import eslint from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: ["dist", "node_modules"],
  },

  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  {
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.node,
        ...globals.browser,
        ...globals.jest,
      },
    },

    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      'no-unused-vars': 'off', 
    },
  },
  {
    files: ["webpack.config.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];
