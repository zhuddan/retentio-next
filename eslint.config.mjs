import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import * as mdx from 'eslint-plugin-mdx';
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import stylistic from '@stylistic/eslint-plugin';
import yml from 'eslint-plugin-yml';
import { defineConfig, globalIgnores } from 'eslint/config';
import jsonc from 'eslint-plugin-jsonc'; // 引入 jsonc 插件
import format from 'eslint-plugin-format';
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    'dist',
    '.next',
    '**/node_modules/**',
    '**/pnpm-lock.yaml',
    'package-lock.json',
  ]),
  ...yml.configs['flat/recommended'],
  {
    ...mdx.flat,
    // optional, if you want to lint code blocks at the same
    processor: mdx.createRemarkProcessor({
      lintCodeBlocks: true,
      // optional, if you want to disable language mapper, set it to `false`
      // if you want to override the default language mapper inside, you can provide your own
      languageMapper: {},
      // optional, same as the `parserOptions.remarkConfigPath`, you have to specify it twice unfortunately
    }),
  },
  {
    ...mdx.flatCodeBlocks,
    rules: {
      ...mdx.flatCodeBlocks.rules,
      // if you want to override some rules for code blocks
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },

  {
    files: ['**/*.mdx', '**/*.md'],
    plugins: {
      format,
    },
    rules: {
      // 2. 调用底层引擎自动处理 Markdown 文本的排版（去除多余空格等）
      'format/prettier': ['error', {
        parser: 'mdx',
        tabWidth: 2,
        singleQuote: true, // 尽量和你的 JS 保持一致
        endOfLine: 'auto',
      }],
      // 3. 防打架：在 MDX 文件中，把排版权全权交给 format，关闭容易冲突的 stylistic 规则
      '@stylistic/indent': 'off',
      '@stylistic/quotes': 'off',
      '@stylistic/semi': 'off',
      '@stylistic/comma-dangle': 'off',
      '@stylistic/array-element-newline': 'off',
      '@stylistic/array-bracket-newline': 'off',
      '@stylistic/object-curly-spacing': 'off',
      '@stylistic/jsx-quotes': 'off',
      '@stylistic/jsx-wrap-multilines': 'off',
    },
  },


  ...jsonc.configs['flat/recommended-with-json'],
  ...jsonc.configs['flat/recommended-with-jsonc'],
  ...jsonc.configs['flat/recommended-with-json5'],
  {
    files: ['**/*.json', '**/*.json5', '**/*.jsonc'],
    rules: {
      // 保持与你 JS/TS 一致的排版风格
      'jsonc/indent': ['error', 2],
      'jsonc/quotes': ['error', 'double'], // JSON 规范必须使用双引号
      'jsonc/quote-props': ['error', 'always'],
      'jsonc/comma-dangle': ['error', 'never'], // 标准 JSON 不允许尾随逗号
      'jsonc/array-bracket-spacing': ['error', 'never'],
      'jsonc/object-curly-spacing': ['error', 'always'],
      'jsonc/key-spacing': ['error', { beforeColon: false, afterColon: true }],
      'jsonc/comma-style': ['error', 'last'],
    },
  },
  {
    files: ['**/*.{ts,js,jsx,cjs,mjs,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.next],
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      '@stylistic/indent': ['error', 2],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/array-bracket-spacing': ['error', 'never'],
      '@stylistic/arrow-parens': ['error', 'always'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/no-multi-spaces': 'error',
      '@stylistic/jsx-quotes': ['error', 'prefer-double'],
      '@stylistic/jsx-wrap-multilines': [
        'error',
        {
          declaration: 'parens-new-line', // 变量声明时
          assignment: 'parens-new-line', // 赋值时
          return: 'parens-new-line', // return 返回时 (最常见)
          arrow: 'parens-new-line', // 箭头函数返回时
          condition: 'parens-new-line', // 三元运算符的条件中
          logical: 'parens-new-line', // 逻辑运算符中
          prop: 'parens-new-line', // 作为 props 传递时
        },
      ],
      '@stylistic/array-element-newline': ['error', 'consistent'],
      '@stylistic/array-bracket-newline': ['error', 'consistent'],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-empty-object-type': ['error', {
        allowInterfaces: 'with-single-extends',
      }],
      'prefer-template': 'error',
    },
  },
  {
    files: ['tests/**/*.{ts,js,jsx,tsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
]);
