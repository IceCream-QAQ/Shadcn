import { resolve } from "node:path"
import { $ } from "bun"
import { readPublicApi } from "../docs/.vitepress/public-api"
import manifest from "../package.json"

await $`bun run vue-tsc -p tsconfig.json --emitDeclarationOnly`

// NodeNext resolves "./Button.vue.js" to "Button.vue.d.ts". Bare ".vue"
// imports emitted by vue-tsc only resolve with bundler-style resolution.
for await (const path of new Bun.Glob("dist/types/**/*.d.ts").scan(".")) {
  const declaration = await Bun.file(path).text()
  const portable = declaration.replace(/(from\s+|import\()(["'])(\.[^"'\n]+\.vue)\2/g, "$1$2$3.js$2")
  if (declaration !== portable) await Bun.write(path, portable)
}

// The installer registers the S-prefixed exports of components/index, including aliases.
const api = readPublicApi(resolve("dist/types"), ["."], { includeAliases: true }).get(".")!
const names = api.components.map(component => component.name)

// WebStorm looks for DefineComponent in a named package export. An empty Pick
// supplies that marker while preserving the component's own props, slots and generics.
await Bun.write(manifest.types, [
  'export * from "./types/index.js"',
  'export { default } from "./types/index.js"',
  'import type * as components from "./types/components/index.js"',
  'import type { DefineComponent } from "vue"',
  ...names.map(name => `export declare const ${name}: typeof components.${name} & Pick<DefineComponent, never>`),
  "",
].join("\n"))

await Bun.write(manifest.exports["./plugin"].types, [
  'export { default } from "./types/plugin.js"',
  'declare module "vue" {',
  "  interface GlobalComponents {",
  ...names.map(name => `    ${name}: typeof import("${manifest.name}")["${name}"]`),
  "  }",
  "}",
  "",
].join("\n"))

const components = api.components.map(({ name, props, events, slots }) => ({
  name,
  source: { symbol: name },
  props: props.map(({ name, required }) => ({ name, required })),
  js: { events: events.map(({ name }) => ({ name })) },
  slots: slots.map(({ name }) => ({ name })),
}))
const webTypes = {
  $schema: "https://raw.githubusercontent.com/JetBrains/web-types/master/schema/web-types.json",
  name: manifest.name,
  version: manifest.version,
  framework: "vue",
  contributions: { html: { "vue-components": components } },
}
await Bun.write(manifest.exports["./web-types.json"], JSON.stringify(webTypes, null, 2) + "\n")
