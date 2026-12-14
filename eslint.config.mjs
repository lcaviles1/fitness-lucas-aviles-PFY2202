import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import hooks from 'eslint-plugin-react-hooks'

export default [
  {ignores: ['dist/**', 'coverage/**', 'node_modules/**']},
  js.configs.recommended,
  {files: ['**/*.{js,jsx,mjs,cjs}'], languageOptions: {parserOptions: {ecmaFeatures: {jsx: true}}}, rules: {
    eqeqeq: 'error', 'prefer-const': 'error', 'no-console': 'error', 'no-unused-vars': ['error', {args: 'after-used'}]
  }},
  {files: ['src/**/*.{js,jsx}', 'tests/**/*.{jsx,js}'], plugins: {react, 'react-hooks': hooks},
    languageOptions: {globals: globals.browser}, rules: {'react/jsx-uses-vars': 'error', ...hooks.configs.recommended.rules}},
  {files: ['**/*.cjs', '**/*.mjs'], languageOptions: {globals: globals.node}},
  {files: ['tests/**/*'], languageOptions: {globals: globals.jest}},
  {files: ['cypress/**/*.js'], languageOptions: {globals: {...globals.mocha, cy: 'readonly'}}}
]
