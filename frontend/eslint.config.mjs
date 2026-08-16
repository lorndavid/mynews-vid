import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The React Compiler-era hooks rules flag two intentional patterns:
      //  1. Reading localStorage / window.location on mount to seed state
      //     (theme, saved articles, share URL, breaking-bar dismissal).
      //  2. `document.cookie = ...` in the language switcher.
      // Both are standard client-side syncs, not stale-state bugs.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Local QA scripts / headless-Chrome artifacts.
    "tmp-check/**",
  ]),
]);

export default eslintConfig;
