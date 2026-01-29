import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Extend Next.js core config
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
      rules: {
      "@typescript-eslint/no-explicit-any": "off", // Disable the rule globally
      "@typescript-eslint/no-unused-vars" : 'off',
      "@next/next/no-img-element": "off", // Ignore <img> warnings
      "jsx-a11y/alt-text": "off", // Ignore missing alt attribute warnings
      "react-hooks/exhaustive-deps": "off" // Ignore useEffect dependency warnings
    },
  },

  // Custom rules
  {
    rules: {
      "react/no-unescaped-entities": "off",
       '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
