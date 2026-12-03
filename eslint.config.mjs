import { stripTypeScriptTypes } from 'node:module';
import js from '@eslint/js';
import esbuild from 'esbuild';
import * as espree from 'espree';

const tsEsbuildParser = {
  parseForESLint(code, options = {}) {
    const filePath = options.filePath || 'file.tsx';
    let jsCode = code;

    if (filePath.endsWith('.ts')) {
      jsCode = stripTypeScriptTypes(code, { mode: 'strip' });
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.jsx')) {
      jsCode = esbuild.transformSync(code, {
        loader: filePath.endsWith('.tsx') ? 'tsx' : 'jsx',
        jsx: 'automatic',
        target: 'es2022',
        sourcemap: false,
      }).code;
    }

    const ast = espree.parse(jsCode, {
      ecmaVersion: 2022,
      sourceType: 'module',
      loc: true,
      range: true,
      tokens: true,
      comment: true,
    });

    return { ast };
  },
};

export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'data/**', '.playwright-cli/**', 'public/**'],
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    languageOptions: {
      parser: tsEsbuildParser,
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        console: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        __dirname: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        fetch: 'readonly',
        AbortSignal: 'readonly',
        AbortController: 'readonly',
        Response: 'readonly',
        RequestInit: 'readonly',
        Headers: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        crypto: 'readonly',
        window: 'readonly',
        document: 'readonly',
        navigator: 'readonly',
        localStorage: 'readonly',
        HTMLElement: 'readonly',
        HTMLButtonElement: 'readonly',
        HTMLDivElement: 'readonly',
        HTMLInputElement: 'readonly',
        HTMLSelectElement: 'readonly',
        KeyboardEvent: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      'no-undef': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
    },
  },
];
