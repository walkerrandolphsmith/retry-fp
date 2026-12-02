import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  clean: true,
  dts: true,
  sourcemap: true,
  format: ['cjs', 'esm', 'iife'],
  globalName: 'RetryFp',
  target: 'es2019',
  minify: process.env.NODE_ENV === 'production',
  splitting: false,
  legacyOutput: false,
})
