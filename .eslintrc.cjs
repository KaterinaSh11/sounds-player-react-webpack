module.exports = {
  env: {
    browser: true,
    es2022: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "standard",
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ["react", "react-hooks"],
  settings: {
    react: {
      version: "detect",
    },
  },
  rules: {
    "react/react-in-jsx-scope": "off",
    "no-unused-vars": ["warn"],
    semi: ["error", "always"],
    quotes: 'off',
    // "comma-dangle": ["error", "always-multiline"],
    "comma-dangle": "off",
    "space-before-function-paren": ["error", "never"],
    'spaced-comment': ['off'],
    
  },
};
