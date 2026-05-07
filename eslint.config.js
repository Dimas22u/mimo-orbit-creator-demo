import js from '@eslint/js';
import globals from 'globals';
export default [{ files: ['**/*.{js,jsx}'], languageOptions: { globals: { ...globals.browser, ...globals.es2022 }, parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } } }, rules: { ...js.configs.recommended.rules, 'no-unused-vars': ['error', { varsIgnorePattern: 'React' }] } }];
