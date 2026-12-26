// Il controllo di pulizia del codice (gira dentro `npm test`, sezione «case»): zero errori o la prova è rossa.
import js from '@eslint/js';
import globals from 'globals';

const regole = { 'no-unused-vars': ['error', { caughtErrors: 'none' }] }; // `catch (e)` senza usare e: il WebView 69 non ha il catch senza nome
export default [
  { ignores: ['app/src/main/assets/web/cases.js', 'node_modules/', 'app/build/', 'build/', 'tests/out/'] }, // cases.js è generato (tools/fai-casi.js)
  js.configs.recommended,
  { rules: regole },
  // l'app: script da browser, ES2019 al massimo (WebView 69); `module` c'è solo quando li carica Node per le prove
  { files: ['app/src/main/assets/web/*.js'], languageOptions: { ecmaVersion: 2019, sourceType: 'script', globals: { ...globals.browser, module: 'readonly' } } },
  { files: ['tools/*.js'], languageOptions: { ecmaVersion: 2022, sourceType: 'commonjs', globals: globals.node } },
  { files: ['**/*.mjs'], languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node, ...globals.browser } } },
];
