import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { createHash } from "node:crypto"
import {
  applyThemePreset, createThemePreset, isCustomTheme, isDefaultTheme, parseThemePreset, themeColorOverrides, themePalettes, themeStyles,
} from "@icecreamqaq/shadcn/themes"

test("all bundled styles and palettes can be selected without creating a custom preset", () => {
  expect(themeStyles.map(style => style.id)).toEqual(["nova", "new-york", "vega", "maia", "lyra", "mira", "luma", "sera", "rhea"])
  expect(createThemePreset()).toMatchObject({ style: "nova", palette: "neutral" })
  expect(isDefaultTheme(createThemePreset())).toBe(true)
  const legacy = { version: 1, style: "new-york", palette: "original" }
  expect(parseThemePreset(legacy)).toEqual(createThemePreset("new-york"))
  expect(isDefaultTheme(parseThemePreset(legacy))).toBe(false)
  expect(new Set(themePalettes.map(p => p.id)).size).toBe(27)
  for (const style of themeStyles) {
    for (const palette of themePalettes) {
      const preset = createThemePreset(style.id, palette.id)
      expect(isCustomTheme(preset)).toBe(false)
      expect(parseThemePreset(preset)).toEqual(preset)
    }
  }
  const keys = Object.keys(themePalettes[0].light).sort()
  for (const palette of themePalettes) for (const mode of ["light", "dark"] as const) {
    expect(Object.keys(palette[mode]).sort()).toEqual(keys)
    expect(Object.values(palette[mode]).join(" ")).not.toContain("var(")
  }
})

test("downloaded settings round-trip with independent light and dark tokens", () => {
  const preset = parseThemePreset({
    ...createThemePreset("lyra", "blue"),
    colors: { light: { primary: "#123", border: "#ffffff80" }, dark: { primary: "#ffc" } },
    parameters: { radius: 14, shadow: "soft", font: "mono", fontSize: 110, density: 90 },
  })
  expect(isCustomTheme(preset)).toBe(true)
  expect(parseThemePreset(JSON.parse(JSON.stringify(preset)))).toEqual(preset)
  expect(themeColorOverrides(preset, "light")).toMatchObject({ primary: "#112233", "primary-foreground": "#ffffff" })
  expect(themeColorOverrides(preset, "dark")).toMatchObject({ primary: "#ffffcc", "primary-foreground": "#000000" })
  expect(() => applyThemePreset(preset)).not.toThrow()
  expect(isCustomTheme(parseThemePreset({ ...createThemePreset("lyra"), parameters: { radius: 0, density: 100, font: "preset" } }))).toBe(false)
  expect(() => parseThemePreset({ ...preset, version: 999 })).toThrow()
  expect(() => parseThemePreset({ ...preset, colors: { light: { primary: "url(example)" } } })).toThrow()
  expect(() => parseThemePreset({ ...preset, parameters: { density: 1000 } })).toThrow()
})

test("the optional theme stylesheet contains compiled, namespaced presets", () => {
  const css = readFileSync("dist/themes.css", "utf8")
  expect(css).not.toContain("@apply")
  expect(css).not.toContain("@import")
  expect(css).not.toContain("--tw-")
  expect(css).not.toContain(".cn-")
  expect(css).toContain("data-sv-style=lyra")
  expect(css).toContain("data-sv-palette=blue")
  expect(css).toContain("--sv-custom-dark-primary")
  const manifest = JSON.parse(readFileSync("dist/theme-fonts/sources.json", "utf8"))
  expect(manifest.fonts).toHaveLength(5)
  for (const face of manifest.fonts) {
    const sheet = face.family === "Inter" ? readFileSync("dist/style.css", "utf8") : css
    expect(sheet).toContain("theme-fonts/" + face.file)
    expect(createHash("sha256").update(readFileSync("dist/theme-fonts/" + face.file)).digest("hex")).toBe(face.sha256)
    expect(readFileSync("dist/theme-fonts/" + face.licenseFile, "utf8")).toContain("SIL OPEN FONT LICENSE")
  }
})
