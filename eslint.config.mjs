import airbnb from "eslint-stylistic-airbnb";
import importX from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
import yml from "eslint-plugin-yml";
import globals from "globals";

export default [
  importX.flatConfigs.recommended,
  airbnb.configs["flat/compat"],
  airbnb.configs["flat/addon-import"],
  prettier,
  ...yml.configs.recommended,
  {
    settings: {
      "import-x/resolver": {
        node: { extensions: [".mjs", ".js", ".json"] },
      },
      "import-x/extensions": [".js", ".mjs", ".jsx"],
      "import-x/ignore": [
        "node_modules",
        "\\.(coffee|scss|css|less|hbs|svg|json)$",
      ],
    },
    rules: {
      "consistent-return": "off",
      "global-require": "error",
      "import-x/default": "off",
      "import-x/extensions": [
        "error",
        "ignorePackages",
        { js: "never", mjs: "never", jsx: "never" },
      ],
      "import-x/no-mutable-exports": "warn",
      "import-x/namespace": "off",
      "import-x/order": [
        "error",
        { groups: [["builtin", "external", "internal"]] },
      ],
      "logical-assignment-operators": "off",
      "max-nested-callbacks": ["warn", 3],
      "no-buffer-constructor": "error",
      "no-duplicate-imports": "off",
      "no-negated-in-lhs": "off",
      "no-new-native-nonconstructor": "off",
      "no-new-object": "error",
      "no-new-require": "error",
      "no-new-symbol": "error",
      "no-object-constructor": "off",
      "no-param-reassign": "off",
      "no-path-concat": "error",
      "no-plusplus": ["warn", { allowForLoopAfterthoughts: true }],
      "no-prototype-builtins": "off",
      "no-shadow-restricted-names": ["error", { reportGlobalThis: false }],
      "no-underscore-dangle": "off",
      "no-unused-private-class-members": "off",
      "no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          ignoreRestSiblings: true,
          caughtErrors: "none",
        },
      ],
      "object-shorthand": "off",
    },
  },
  {
    files: ["**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
  {
    files: ["storybook/**/*.{js,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      "import-x/no-extraneous-dependencies": [
        "error",
        { devDependencies: true },
      ],
      "import-x/no-unresolved": ["error", { ignore: ["\\?raw$"] }],
    },
  },
  {
    files: ["gulpfile.mjs"],
    rules: {
      "import-x/no-extraneous-dependencies": [
        "error",
        { devDependencies: true },
      ],
    },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        Drupal: "readonly",
        DrupalTranslations: "readonly",
        drupalSettings: "readonly",
        jQuery: "readonly",
        once: "readonly",
        $: "readonly",
      },
    },
  },
];
