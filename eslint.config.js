import eslint from 'eslint';
import reactPlugin from 'eslint-plugin-react';
import typescriptPlugin from '@typescript-eslint/eslint-plugin';
import prettierPlugin from 'eslint-plugin-prettier';
import parser from '@typescript-eslint/parser';

const { Linter } = eslint;

const config = /** @type {Linter.FlatConfig} */ ([
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      parser: parser,
      globals: {
        browser: true,
      },
    },
    plugins: {
      react: reactPlugin,
      "@typescript-eslint": typescriptPlugin,
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
      // Здесь можно добавлять свои правила
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
]);

export default config;
