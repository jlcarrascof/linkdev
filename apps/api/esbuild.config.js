const { esbuildDecorators } = require('esbuild-plugin-tsc');

module.exports = (serverless) => {
  return {
    plugins: [esbuildDecorators()],
  };
};