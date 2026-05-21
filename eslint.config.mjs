import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: true,
  vue: true,
  formatters: {
    css: true,
    html: true,
    markdown: 'prettier',
  },
  ignores: [
    'dist',
    'coverage',
    'docs/**',
    'references/**',
  ],
  rules: {
    'antfu/top-level-function': 'off',
  },
})
