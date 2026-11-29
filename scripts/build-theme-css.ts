import { readFile, writeFile } from "node:fs/promises"
import { transform } from "lightningcss"
import { themeModes, themePalettes, themeStyles } from "../src/themes/index"
import { buildPresetStyles } from "./build-preset-styles"
import { fontFaceRules, styleTokens } from "./theme-css-tokens"

const rules: string[] = [fontFaceRules("optional")]
const tokens = Object.keys(themePalettes[0].light)
for (const palette of themePalettes) {
  const properties = themeModes.flatMap(mode => tokens.map(token =>
    `--sv-palette-${mode}-${token}: ${palette[mode][token]};`))
  rules.push(`[data-sv-palette="${palette.id}"] { ${properties.join("\n")} }`)
}
rules.push(`[data-sv-palette] { ${themeModes.flatMap(mode => tokens.map(token =>
  `--sv-custom-${mode}-${token}: initial;`)).join("\n")} }`)
for (const mode of themeModes) {
  const selector = mode === "light" ? "[data-sv-palette]"
    : "[data-sv-palette].sv-dark, .sv-dark [data-sv-palette], [data-sv-palette] .sv-dark"
  rules.push(`${selector} { ${tokens.map(token =>
    `--sv-${token}: var(--sv-custom-${mode}-${token}, var(--sv-palette-${mode}-${token}));`).join("\n")} }`)
}
for (const style of themeStyles) {
  rules.push(`[data-sv-style="${style.id}"] { ${styleTokens(style)} }`)
}

rules.push(await buildPresetStyles())
rules.push(await readFile("src/styles/theme-adjustments.css", "utf8"))
const { code } = transform({
  filename: "themes.css", code: Buffer.from(rules.join("\n")), minify: true,
  targets: { chrome: 111 << 16, safari: (16 << 16) | (4 << 8), firefox: 128 << 16 },
})
await writeFile("dist/themes.css", code)
