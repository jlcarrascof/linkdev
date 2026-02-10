// apps/api/esbuild-plugins.js
const esbuildDecorators = require('esbuild-plugin-tsc');

module.exports = [
  esbuildDecorators({
    force: true // Forzamos a que use TSC para emitir los metadatos de NestJS
  })
];