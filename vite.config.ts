import { readdirSync } from "node:fs"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"
import manifest from "./package.json"
import { componentClassOverrides } from "./scripts/class-overrides"

const components = readdirSync("src/components", { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(({ name }) => [`components/${name}`, `src/components/${name}/index.ts`])
const external = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies })

export default defineConfig({
  plugins: [componentClassOverrides(), vue()],
  build: {
    target: "es2022",
    minify: false,
    reportCompressedSize: false,
    lib: {
      entry: { index: "src/index.ts", plugin: "src/plugin.ts", themes: "src/themes/index.ts", ...Object.fromEntries(components) },
      formats: ["es"],
      fileName: (_, entry) => `${entry}.js`,
    },
    rollupOptions: {
      external: id => external.some(pkg => id === pkg || id.startsWith(pkg + "/")),
      output: {
        chunkFileNames: "shared/[name]-[hash].js",
        // Keep Shiki's dynamic language imports out of the plain CodeBlock module.
        manualChunks: { highlighter: ["src/components/code-block/useHighlightedCode.ts"] },
      },
    },
  },
})
