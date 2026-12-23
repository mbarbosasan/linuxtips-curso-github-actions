const { defineConfig } = require('jest');

module.exports = defineConfig({
  coverageThreshold: {
    global: {
      // Requires 75% branch coverage
      branches: 75,
      // Requires 75% function coverage
      functions: 75,
      // Requires 75% line coverage
      lines: 75,
      // Require that no more than 10 statements are uncovered
      statements: -10,
    },
  },
});
