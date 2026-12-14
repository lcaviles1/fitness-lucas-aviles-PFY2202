module.exports = {
  projects: [
    {
      displayName: 'frontend', testEnvironment: 'jsdom',
      testEnvironmentOptions: {customExportConditions: ['node', 'node-addons']},
      testMatch: ['<rootDir>/tests/**/*.test.[jt]s?(x)'],
      setupFilesAfterEnv: ['<rootDir>/tests/setup.js']
    },
    {displayName: 'api', testEnvironment: 'node', testMatch: ['<rootDir>/tests/**/*.check.cjs']}
  ],
  collectCoverageFrom: ['src/**/*.{js,jsx}', 'server/*.cjs'],
  coverageThreshold: {global: {statements: 90, functions: 90, lines: 90, branches: 85}}
}
