import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      // Copy keeps its original wording/quotes verbatim.
      "react/no-unescaped-entities": "off",
      // Reading localStorage / matchMedia after mount is deliberate (keeps SSR and hydration identical).
      "react-hooks/set-state-in-effect": "off",
      // shadcn/ui sidebar skeleton uses Math.random() for its demo width.
      "react-hooks/purity": "off",
    },
  },
]);
