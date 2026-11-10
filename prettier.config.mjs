// @ts-check

/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
  semi: false,
  singleQuote: true,
  trailingComma: 'none',
  printWidth: 100,
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './app/assets/css/main.css',
  tailwindFunctions: ['tv'],
  overrides: [
    {
      // Keep one-line-per-entry frontmatter (gallery items, stack lists) readable
      files: 'content/**/*.md',
      options: { printWidth: 1000, singleQuote: false }
    }
  ]
}
