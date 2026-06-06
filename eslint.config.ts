import js from "@eslint/js"
import markdown from "@eslint/markdown"
import json from "@eslint/json"
import globals from "globals"
import tseslint from "typescript-eslint"
import react from "eslint-plugin-react"
import astro from "eslint-plugin-astro"
import astroParser from "astro-eslint-parser"
import prettier from "eslint-config-prettier"
import reactHooks from "eslint-plugin-react-hooks"
import { globalIgnores, defineConfig } from "eslint/config"

interface EslintPlugin {
  rules?: Record<string, { create: (context: unknown) => unknown }>
}

function shimPlugin(plugin: unknown) {
  if (!plugin || typeof plugin !== "object") return
  const p = plugin as EslintPlugin
  if (!p.rules) return
  for (const rule of Object.values(p.rules)) {
    if (typeof rule === "object" && rule !== null && "create" in rule) {
      const originalCreate = rule.create
      rule.create = function (context: unknown) {
        const c = context as Record<string, unknown>
        const proxyContext = new Proxy(c, {
          get(target, prop, receiver) {
            if (prop === "getFilename") {
              return () => target.filename
            }
            if (prop === "getSourceCode") {
              return () => target.sourceCode
            }
            if (prop === "getCwd") {
              return () => target.cwd
            }
            if (prop === "getPhysicalFilename") {
              return () => target.physicalFilename
            }
            return Reflect.get(target, prop, receiver)
          },
        })
        return originalCreate.call(this, proxyContext)
      }
    }
  }
}

shimPlugin(react)
shimPlugin(reactHooks)

export default defineConfig(
  globalIgnores([
    "node_modules/",
    ".astro/",
    ".github/",
    ".vscode/",
    "dist/",
    "public/r/",
    "package-lock.json",
  ]),
  {
    files: ["**/*.{md,mdx}"],
    plugins: { markdown },
    extends: [markdown.configs.recommended],
  },
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: [json.configs.recommended],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: [js.configs.recommended],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: { globals: { ...globals.browser } },
  },
  ...tseslint.configs.recommended,
  {
    settings: {
      react: {
        version: "detect",
      },
    },
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: {
      reactHooks: reactHooks as any,
      react: react as any,
    },
    extends: [
      reactHooks.configs.flat["recommended-latest"],
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
    ],
  },
  {
    plugins: { astro },
    languageOptions: {
      parser: astroParser,
      parserOptions: {
        parser: "@typescript-eslint/parser",
        extraFileExtensions: [".astro"],
      },
    },
    extends: [
      ...astro.configs.recommended.filter(c => !c.files),
      ...astro.configs["jsx-a11y-strict"].filter(c => !c.files),
    ],
    files: ["**/*.astro"],
  },
  prettier,
)
