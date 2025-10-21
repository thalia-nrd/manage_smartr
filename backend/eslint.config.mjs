import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    files: ['**/*.ts'],
    ignores: ['dist/**', 'node_modules/**'],
    extends: [
      ...tseslint.configs.recommended,
      'plugin:@typescript-eslint/recommended',
    ],
    rules: {
      'no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^I?\\w+$',
          argsIgnorePattern: '^_',
        },
      ],

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^I?\\w+$',
          argsIgnorePattern: '^_',
        },
      ],
    },
  },
];
