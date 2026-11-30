// @ts-check
import antfu from '@antfu/eslint-config'

export default antfu({
  stylistic: false,
  rules: {
    // Ignore rules clashing with Oxfmt
    'unicorn/number-literal-case': 'off',
  },
})
