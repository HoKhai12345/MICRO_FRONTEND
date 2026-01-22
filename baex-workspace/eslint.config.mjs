import nx from '@nx/eslint-plugin';
import angular from 'angular-eslint';
import tsLint from 'typescript-eslint';
import eslint from '@eslint/js';

export default tsLint.config(
  {
    ignores: ['**/dist', '**/node_modules', '**/out-tsc'],
  },

  // --- CẤU HÌNH CHO TYPESCRIPT (.ts) ---
  {
    files: ['**/*.ts'],
    plugins: {
      '@angular-eslint': angular.tsPlugin,
      '@typescript-eslint': tsLint.plugin,
    },
    languageOptions: {
      parser: tsLint.parser,
      parserOptions: { projectService: true },
    },
    extends: [
      eslint.configs.recommended,
      ...tsLint.configs.recommended,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // 1. CẢNH BÁO khi dùng 'any' trong code TypeScript
      '@typescript-eslint/no-explicit-any': 'warn',

      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },

  // --- CẤU HÌNH CHO HTML TEMPLATE (.html) ---
  {
    files: ['**/*.html'],
    plugins: {
      '@angular-eslint/template': angular.templatePlugin,
    },
    languageOptions: {
      parser: angular.templateParser,
    },
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
    ],
    rules: {
      // 2. CẢNH BÁO khi dùng $any() trong template HTML
      '@angular-eslint/template/no-any': 'warn',
    },
  },

  // --- CẤU HÌNH NX BOUNDARIES ---
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    plugins: { '@nx': nx },
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [{ sourceTag: '*', onlyDependOnLibsWithTags: ['*'] }],
        },
      ],
    },
  }
);
