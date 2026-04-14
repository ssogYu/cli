const path = require('node:path');
const dotenv = require('dotenv');

function loadEnv(envFile) {
  const basePath = path.resolve(__dirname, '../.env');
  const targetPath = path.resolve(__dirname, `../${envFile}`);

  dotenv.config({ path: basePath, quiet: true });
  dotenv.config({ path: targetPath, override: true, quiet: true });
}

function createDotenvPlugin(envFile) {
  return {
    apply(compiler) {
      compiler.hooks.beforeCompile.tap('DotenvPlugin', () => {
        loadEnv(envFile);
      });
    },
  };
}

module.exports = { createDotenvPlugin };
