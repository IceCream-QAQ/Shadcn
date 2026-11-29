import { DEFAULT_THEME_STYLE, themePalettes, themeStyles, type ThemeStyle } from "./catalog.js"

export { DEFAULT_THEME_STYLE, themePalettes, themeStyles, type ThemePalette, type ThemeStyle } from "./catalog.js"
export type ThemeMode = "light" | "dark"
export type ThemeFont = "preset" | "system" | "sans" | "serif" | "mono"
export type ThemeShadow = "preset" | "none" | "soft" | "medium" | "strong"

export interface ThemeParameters {
  font: ThemeFont
  fontSize: number
  radius: number
  shadow: ThemeShadow
  density: number
}

/** Portable settings. Color names correspond to CSS tokens without their --sv- prefix. */
export interface ThemePreset {
  version: 1
  style: string
  palette: string
  colors: Record<ThemeMode, Record<string, string>>
  parameters: Partial<ThemeParameters>
}

const styles = new Map(themeStyles.map(style => [style.id, style]))
const palettes = new Map(themePalettes.map(palette => [palette.id, palette]))
export const themeModes = ["light", "dark"] as const
const fontFamilies = {
  system: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  sans: '"SV Inter", Inter, "Helvetica Neue", Arial, "PingFang SC", sans-serif',
  serif: '"SV Playfair Display", Georgia, "Songti SC", SimSun, serif',
  mono: '"SV JetBrains Mono", ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace',
}
const shadows = {
  none: "0 0 #0000",
  soft: "0 1px 4px rgb(15 23 42 / 10%)",
  medium: "0 4px 12px rgb(15 23 42 / 18%)",
  strong: "0 8px 24px rgb(15 23 42 / 28%)",
}

export function themeDefaults(style: ThemeStyle): ThemeParameters {
  return { font: "preset", fontSize: 100, radius: style.radius, shadow: "preset", density: 100 }
}

export function createThemePreset(style: string = DEFAULT_THEME_STYLE, palette?: string): ThemePreset {
  const selected = styles.get(style)
  if (!selected) throw new TypeError("未知组件风格 " + style)
  const color = palette ?? selected.palette
  if (!palettes.has(color)) throw new TypeError("未知内置配色 " + color)
  return { version: 1, style, palette: color, colors: { light: {}, dark: {} }, parameters: {} }
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function normalizeThemeHex(value: string): string {
  if (!/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)) throw new TypeError("颜色需要使用 HEX 格式")
  let hex = value.slice(1).toLowerCase()
  if (hex.length <= 4) hex = [...hex].map(digit => digit + digit).join("")
  if (hex.length === 8 && hex.endsWith("ff")) hex = hex.slice(0, 6)
  return "#" + hex
}

export function parseThemePreset(value: unknown): ThemePreset {
  if (!record(value) || value.version !== 1 || typeof value.style !== "string" || typeof value.palette !== "string")
    throw new TypeError("无效的主题设定文件或版本")
  const preset = createThemePreset(value.style, value.palette)
  const palette = palettes.get(preset.palette)!
  if (value.colors !== undefined && !record(value.colors)) throw new TypeError("无效的配色设定")
  for (const mode of themeModes) {
    const tokens = value.colors?.[mode]
    if (tokens === undefined) continue
    if (!record(tokens)) throw new TypeError("无效的配色设定")
    for (const [key, color] of Object.entries(tokens)) {
      if (!Object.hasOwn(palette[mode], key) || typeof color !== "string") throw new TypeError("未知颜色变量 " + key)
      preset.colors[mode][key] = normalizeThemeHex(color)
    }
  }
  const params = value.parameters ?? {}
  if (!record(params)) throw new TypeError("无效的主题参数")
  const defaults = themeDefaults(styles.get(preset.style)!)
  for (const key of ["radius", "fontSize", "density"] as const) {
    const n = params[key]
    if (n === undefined || n === defaults[key]) continue
    const [min, max] = key === "radius" ? [0, 24] : [80, 125]
    if (typeof n !== "number" || !Number.isFinite(n) || n < min || n > max) throw new RangeError("主题参数超出范围 " + key)
    preset.parameters[key] = n
  }
  if (params.font !== undefined && params.font !== "preset") {
    if (typeof params.font !== "string" || !Object.hasOwn(fontFamilies, params.font)) throw new TypeError("未知字体")
    preset.parameters.font = params.font as keyof typeof fontFamilies
  }
  if (params.shadow !== undefined && params.shadow !== "preset") {
    if (typeof params.shadow !== "string" || !Object.hasOwn(shadows, params.shadow)) throw new TypeError("未知阴影")
    preset.parameters.shadow = params.shadow as keyof typeof shadows
  }
  return preset
}

export function isCustomTheme(preset: ThemePreset): boolean {
  return Object.keys(preset.parameters).length > 0 || themeModes.some(mode => Object.keys(preset.colors[mode]).length > 0)
}

export function isDefaultTheme(preset: ThemePreset): boolean {
  return preset.style === DEFAULT_THEME_STYLE && preset.palette === styles.get(DEFAULT_THEME_STYLE)!.palette && !isCustomTheme(preset)
}

/** Contrast of an edited primary color against black and white in linear sRGB. */
function onPrimary(color: string, mode: ThemeMode): string {
  const hex = normalizeThemeHex(color).slice(1)
  const alpha = hex.length === 8 ? parseInt(hex.slice(6), 16) / 255 : 1
  const channels = [0, 2, 4].map(i => {
    const s = parseInt(hex.slice(i, i + 2), 16) / 255 * alpha + (mode === "light" ? 1 - alpha : 0)
    return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4
  })
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722 > .179 ? "#000000" : "#ffffff"
}

export function themeColorOverrides(preset: ThemePreset, mode: ThemeMode): Record<string, string> {
  const tokens = { ...preset.colors[mode] }
  if (tokens.primary) tokens["primary-foreground"] ??= onPrimary(tokens.primary, mode)
  return tokens
}

/** Apply an exported JSON file or a built-in combination to an element, including its portals when applied to html. */
export function applyThemePreset(settings: unknown, target?: HTMLElement): void {
  const preset = parseThemePreset(settings)
  const element = target ?? (typeof document === "undefined" ? undefined : document.documentElement)
  if (!element) return
  const inline = element.style
  if (isDefaultTheme(preset) && element === element.ownerDocument.documentElement) {
    element.removeAttribute("data-sv-style")
    element.removeAttribute("data-sv-palette")
  } else {
    element.setAttribute("data-sv-style", preset.style)
    element.setAttribute("data-sv-palette", preset.palette)
  }
  function set(name: string, value: string | undefined) {
    if (value === undefined) inline.removeProperty(name)
    else inline.setProperty(name, value)
  }
  const palette = palettes.get(preset.palette)!
  for (const mode of themeModes) {
    const overrides = themeColorOverrides(preset, mode)
    for (const token of Object.keys(palette[mode]))
      set(`--sv-custom-${mode}-${token}`, overrides[token])
  }
  const { radius, font, fontSize, shadow, density } = preset.parameters
  set("--sv-custom-radius", radius !== undefined ? radius + "px" : undefined)
  set("--sv-custom-font", font && font !== "preset" ? fontFamilies[font] : undefined)
  set("--sv-custom-type-scale", fontSize !== undefined ? String(fontSize / 100) : undefined)
  set("--sv-custom-shadow", shadow && shadow !== "preset" ? shadows[shadow] : undefined)
  set("--sv-custom-spacing", density !== undefined ? density / 400 + "rem" : undefined)
  element.toggleAttribute("data-sv-custom-radius", radius !== undefined)
  element.toggleAttribute("data-sv-custom-font", font !== undefined)
  element.toggleAttribute("data-sv-custom-type", fontSize !== undefined)
  element.toggleAttribute("data-sv-custom-shadow", shadow !== undefined)
  element.toggleAttribute("data-sv-custom-size", density !== undefined)
}
