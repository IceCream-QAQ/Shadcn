import { cp, mkdir, readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import tailwind from "@tailwindcss/postcss"
import { transform } from "lightningcss"
import postcss, { type Rule } from "postcss"
import { themePalettes } from "../src/themes/catalog"
import { presetSelector } from "../src/styles/presets/slots"
import { buildPresetStyles, scopeLegacyButtonHover } from "./build-preset-styles"
import { callerUtilityRules } from "./class-overrides"
import { baseStyle, fontFaceRules, styleTokens } from "./theme-css-tokens"

const input = resolve("src/styles/index.css")
const { root } = await postcss([tailwind({ optimize: false })])
  .process(await readFile(input, "utf8"), { from: input })
root.walkRules(".sv\\:hover\\:bg-primary\\/90:hover", scopeLegacyButtonHover)

// Keep Tailwind's shadow color and ring composition. Only the baked-in shadow
// on these parts is a New York fallback; an explicit caller utility wins.
for (const [part, utility] of [
  ["switch", "shadow-xs"],
  ["select-trigger", "shadow-xs"],
  ["slider-thumb", "shadow-sm"],
  ["tabs-trigger", "data-[state=active]:shadow-sm"],
] as const) {
  const selector = part === "tabs-trigger"
    ? '.sv\\:data-\\[state\\=active\\]\\:shadow-sm[data-state="active"]'
    : `.sv\\:${utility}`
  root.walkRules(selector, rule => {
    rule.walkDecls("--tw-shadow", shadow => {
      rule.after({
        selector: `${rule.selector}:where(${presetSelector(part)}):not(:where([data-sv-class~="sv:${utility}"]))`,
        nodes: [{ prop: shadow.prop, value: `var(--sv-${part}-shadow,${shadow.value})` }],
      })
    })
  })
}

// Portals mount outside the application subtree. Each styled component marks
// its actual DOM element, so the same reset applies inside a dialog or a menu.
const owned = ":where([data-sv-ui], [data-sv-ui] *)"
const outermost = ":where([data-sv-ui]):not(:where([data-sv-ui] *))"
function scopeBase(selector: string) {
  if (selector === "html" || selector === ":host") return outermost
  if (selector === "*") return owned
  return selector.startsWith("::") ? owned + selector : selector + owned
}

function scopeSonner(rule: Rule) {
  if (rule.parent?.type === "atrule" && rule.parent.name === "keyframes") return
  rule.selectors = rule.selectors.map(selector => {
    if (selector.startsWith("html[")) return selector + " :where(.sv-toaster)"
    if (selector.includes("[data-sonner-toaster]"))
      return selector.replace("[data-sonner-toaster]", ":where(.sv-toaster)[data-sonner-toaster]")
    return ":where(.sv-toaster) " + selector
  })
}

root.walkAtRules("layer", layer => {
  if (layer.params === "properties") layer.params = "sv-properties"
  if (layer.params === "sv-sonner") layer.walkRules(scopeSonner)
  if (layer.params === "sv-base" || layer.params === "sv-properties")
    layer.walkRules(rule => { rule.selectors = [...new Set(rule.selectors.map(scopeBase))] })
  if (layer.params === "sv-base") {
    layer.append({ selector: owned, nodes: [{ prop: "border-color", value: "var(--sv-border)" }] })
    layer.append({ selector: outermost, nodes: [{ prop: "color", value: "var(--sv-foreground)" }] })
    // Native editors otherwise inherit the host's text color from preflight.
    layer.append({
      selector: `:where(input,textarea)${outermost}:is([data-sv-part=input],[data-sv-part=textarea])`,
      nodes: [{ prop: "color", value: "var(--sv-foreground)" }],
    })
  }
})

// Tailwind's prefix covers utilities and theme tokens. Generated properties
// and CSS animation names share a document-wide registry and need a prefix too.
const keyframes = new Map<string, string>()
root.walkAtRules("keyframes", rule => {
  const name = "sv-" + rule.params
  keyframes.set(rule.params, name)
  rule.params = name
})
root.walkAtRules("property", rule => { rule.params = rule.params.replace(/^--tw-/, "--sv-tw-") })
root.walkDecls(decl => {
  decl.prop = decl.prop.replace(/^--tw-/, "--sv-tw-")
  decl.value = decl.value.replaceAll("--tw-", "--sv-tw-")
  if (/^(animation(?:-name)?|--sv-animate-.+)$/.test(decl.prop))
    decl.value = decl.value.replace(/[\w-]+/g, token => keyframes.get(token) ?? token)
})

// Emit ordinary scoped CSS. A host importing its own Tailwind layers after
// this file must not reset a component's padding, border, or background.
root.walkAtRules("layer", layer => {
  if (layer.nodes) layer.replaceWith(...layer.nodes)
  else layer.remove()
})

const palette = themePalettes.find(p => p.id === baseStyle.palette)!
for (const [selector, colors] of [[":root, :host", palette.light], [".sv-dark", palette.dark]] as const) {
  const tokens = Object.entries(colors).map(([token, value]) => `--sv-${token}: ${value};`).join("\n")
  root.append(postcss.parse(`${selector} { ${tokens} ${selector === ".sv-dark" ? "" : styleTokens(baseStyle)} }`))
}
root.append(postcss.parse(fontFaceRules("base")))
const { code } = transform({
  filename: input,
  code: Buffer.from(root.toString()),
  minify: true,
  visitor: callerUtilityRules,
  targets: { chrome: 111 << 16, safari: (16 << 16) | (4 << 8), firefox: 128 << 16 },
})
await mkdir("dist", { recursive: true })
await cp("src/styles/presets/fonts", "dist/theme-fonts", { recursive: true })
await writeFile("dist/style.css", code.toString() + "\n" + await buildPresetStyles("base"))
await writeFile("dist/style.css.d.ts", "export {}\n")
