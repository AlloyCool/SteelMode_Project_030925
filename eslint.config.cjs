const eslint = require('eslint');
const reactPlugin = require('eslint-plugin-react');
const typescriptPlugin = require('@typescript-eslint/eslint-plugin');
const prettierPlugin = require('eslint-plugin-prettier');
const parser = require('@typescript-eslint/parser');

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

module.exports = config;

