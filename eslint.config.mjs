import js from '@eslint/js';
import globals from 'globals';
import prettierConfig from 'eslint-config-prettier';

export default [
  // 1. Standard-Empfehlungen von ESLint aktivieren
  js.configs.recommended,

  // 2. Projekt-spezifische Einstellungen & Regeln
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Kennt document, window, console, fetch etc.
        ...globals.node, // Kennt module, require, __dirname (wichtig für webpack.config.js)
      },
    },
    rules: {
      'no-unused-vars': 'warn', // Warnt bei ungenutzten Variablen, blockiert aber nicht sofort
      'no-console': 'off', // Erlaubt console.log während der Entwicklung
      'prefer-const': 'error', // Erzwingt const, wenn eine Variable nicht neu zugewiesen wird
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-template': 'error',
      'prefer-arrow-callback': 'error',
      curly: ['error', 'all'],
      'no-else-return': 'error',
    },
  },

  // 3. Build-Ordner und Dependencies ignorieren
  {
    ignores: ['dist/**', 'node_modules/**'],
  },

  // 4. MUSS AN LETZTER STEHEN: Schaltet ESLint-Rules aus, die Prettier übernimmt
  prettierConfig,
];
