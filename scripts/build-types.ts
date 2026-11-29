import { $ } from "bun"

await $`bun run vue-tsc -p tsconfig.json --emitDeclarationOnly`

// NodeNext resolves "./Button.vue.js" to "Button.vue.d.ts". Bare ".vue"
// imports emitted by vue-tsc only resolve with bundler-style resolution.
for await (const path of new Bun.Glob("dist/types/**/*.d.ts").scan(".")) {
  const declaration = await Bun.file(path).text()
  const portable = declaration.replace(/(from\s+|import\()(["'])(\.[^"'\n]+\.vue)\2/g, "$1$2$3.js$2")
  if (declaration !== portable) await Bun.write(path, portable)
}
