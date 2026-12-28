// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', '.expo/*', 'supabase/functions/**'],
  },
  {
    files: ['src/**/*.{ts,tsx,js,jsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/modules/*/*',
                '**/modules/*/*',
                '../modules/*/*',
                '../../modules/*/*',
              ],
              message:
                'Import feature modules only through their index.ts barrel (docs/03-architecture.md).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/core/**/*.{ts,tsx,js,jsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/modules',
                '@/modules/*',
                '@/modules/*/*',
                '**/modules/**',
                '../modules/**',
                '../../modules/**',
              ],
              message:
                'src/core must not depend on src/modules (docs/03-architecture.md).',
            },
          ],
        },
      ],
    },
  },
]);
