import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

/** Line counts for every source file, so the code city on the page draws this site itself. */
function sourceFiles() {
  const root = fileURLToPath(new URL('./src/', import.meta.url))
  return readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((path) => /\.(ts|vue|css)$/.test(path))
    .sort()
    .map((path) => ({ path, lines: readFileSync(root + path, 'utf8').trimEnd().split('\n').length }))
}

export default defineConfig({
  // Relative paths, so the build works at a domain root and under /repo-name/ on GitHub Pages.
  base: './',
  plugins: [vue()],
  define: { __SOURCE_FILES__: JSON.stringify(sourceFiles()) },
  test: { environment: 'jsdom' },
})
