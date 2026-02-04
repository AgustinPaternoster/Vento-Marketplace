export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Enforce lowercase subject (except for WIP commits)
    'subject-case': [2, 'always', 'lower-case'],
    // Disable line length limits
    'body-max-line-length': [0, 'always', Infinity],
    'footer-max-line-length': [0, 'always', Infinity],
    // Allowed commit types (aligned with project standards)
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New functionality
        'fix',      // Bug fixes
        'docs',     // Documentation changes
        'refactor', // Code changes without adding features or fixing bugs
        'WIP',      // Work in progress (exception for cross-machine work)
      ],
    ],
  },
  ignores: [
    // Ignore merge commits
    (message) => message.includes('Merge'),
  ],
};
