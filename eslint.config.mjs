import { createRequire } from "node:module";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";
import prettierRecommended from "eslint-plugin-prettier/recommended";

const require = createRequire(import.meta.url);
const tsPlugin = require("@typescript-eslint/eslint-plugin");

const formattingPlaceholder = {
  meta: {
    type: "layout",
    schema: false,
  },
  create() {
    return {};
  },
};

const removedFormattingRules = [
  "brace-style",
  "comma-dangle",
  "comma-spacing",
  "func-call-spacing",
  "indent",
  "keyword-spacing",
  "lines-between-class-members",
  "member-delimiter-style",
  "no-extra-parens",
  "no-extra-semi",
  "object-curly-spacing",
  "quotes",
  "semi",
  "space-before-blocks",
  "space-before-function-paren",
  "space-infix-ops",
  "type-annotation-spacing",
];

removedFormattingRules.forEach((name) => {
  if (!tsPlugin.rules[name]) {
    tsPlugin.rules[name] = formattingPlaceholder;
  }
});

if (!tsPlugin.rules["no-throw-literal"] && tsPlugin.rules["only-throw-error"]) {
  tsPlugin.rules["no-throw-literal"] = tsPlugin.rules["only-throw-error"];
}

const configDirectory = dirname(fileURLToPath(import.meta.url));

const compat = new FlatCompat({
  baseDirectory: configDirectory,
});

function registerPluginsOnce(configs) {
  const seen = new Set();

  return configs.map((config) => {
    if (!config.plugins) return config;

    const plugins = { ...config.plugins };

    Object.keys(plugins).forEach((name) => {
      if (seen.has(name)) {
        delete plugins[name];
      } else {
        seen.add(name);
      }
    });

    return { ...config, plugins };
  });
}

const eslintConfig = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "coverage/**",
      "next-env.d.ts",
      "pnpm-lock.yaml",
    ],
  },

  ...registerPluginsOnce([
    ...compat.extends("airbnb", "next/core-web-vitals"),

    ...compat.extends("airbnb-typescript", "next/typescript").map((config) => ({
      ...config,
      files: ["**/*.{ts,tsx,mts}"],
    })),
  ]),

  {
    files: ["**/*.{ts,tsx,mts}"],

    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: configDirectory,
      },
    },

    settings: {
      react: {
        version: "detect",
      },

      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: "./tsconfig.json",
        },

        node: {
          extensions: [
            ".js",
            ".jsx",
            ".mjs",
            ".cjs",
            ".ts",
            ".tsx",
            ".mts",
            ".d.ts",
          ],
        },
      },
    },

    rules: {
      "import/extensions": "off",
      "import/prefer-default-export": "off",

      "react/function-component-definition": [
        "error",
        {
          namedComponents: "arrow-function",
          unnamedComponents: "arrow-function",
        },
      ],

      "react/jsx-no-bind": "off",
      "react/require-default-props": "off",

      "@typescript-eslint/no-use-before-define": [
        "error",
        {
          functions: false,
          classes: true,
          variables: true,
          typedefs: false,
        },
      ],
    },
  },

  {
    rules: {
      "no-void": ["error", { allowAsStatement: true }],
      "no-continue": "off",

      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: [
            "**/*.config.{js,mjs,cjs,ts,mts}",
            "eslint.config.mjs",
            "**/*.{test,spec}.{js,mjs,cjs,ts,mts,tsx}",
          ],
        },
      ],
    },
  },

  prettierRecommended,
];

export default eslintConfig;
