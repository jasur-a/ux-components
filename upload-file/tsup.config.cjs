const { defineConfig } = require('tsup');

module.exports = defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,

  platform: 'browser',

  external: [
    'react',
    'react-dom',
    'heic2any',
  ],

  bundle: true,
  splitting: false,
  treeshake: true,
});