// eslint.config.mjs
import globals from "globals";
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  // 1. Configuración recomendada por defecto de ESLint (la base)
  pluginJs.configs.recommended,

  // 2. Tu configuración personalizada Vento
  {
    // Define sobre qué archivos actúa
    files: ["**/*.js", "**/*.mjs", "**/*.cjs"],

    languageOptions: {
      // Define variables globales (document, window, process, etc.)
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      ecmaVersion: "latest",
      sourceType: "module",
    },

    // 3. Las reglas Vento (Syntax & Style)
    rules: {
      // camelCase para variables y propiedades
      "camelcase": ["error", { "properties": "always" }],

      // PascalCase para Clases (Constructores)
      "new-cap": ["error", { "newIsCap": true, "capIsNew": true }],

      // Prohibido var, priorizar const
      "no-var": "error",
      "prefer-const": "error",

      // Preferir Arrow Functions en callbacks
      "prefer-arrow-callback": "error",

      // Punto y coma obligatorio
      "semi": ["error", "always"],

      // TODOs con etiquetas claras (aviso)
      "no-warning-comments": ["warn", { 
          "terms": ["todo", "fixme"], 
          "location": "start" 
      }]
    },
  },
];