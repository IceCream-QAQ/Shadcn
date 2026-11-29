import { useStorage } from "@vueuse/core"
import { computed, watch, type Ref } from "vue"
import { withBase } from "vitepress"
import { preferenceKey } from "./preference-key"
import {
  DEFAULT_THEME_STYLE, applyThemePreset, createThemePreset, isCustomTheme, isDefaultTheme, normalizeThemeHex, parseThemePreset,
  themeColorOverrides, themeDefaults, themePalettes, themeStyles,
  type ThemeMode, type ThemeParameters, type ThemePreset,
} from "@icecreamqaq/shadcn/themes"

let context: CanvasRenderingContext2D | null = null
const converted = new Map<string, string>()

// Use the browser's sRGB conversion for the registry's OKLCH colors, including alpha.
function displayHex(color: string) {
  if (color.startsWith("#")) return normalizeThemeHex(color)
  if (converted.has(color)) return converted.get(color)!
  context ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("浏览器无法读取颜色")
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const bytes = context.getImageData(0, 0, 1, 1).data
  const hex = normalizeThemeHex("#" + [...bytes].map(n => n.toString(16).padStart(2, "0")).join(""))
  converted.set(color, hex)
  return hex
}

export function useThemePreview(mode: Ref<ThemeMode>, report: (message: string) => void) {
  const preset = useStorage<ThemePreset>(preferenceKey("theme-preset:v1"), createThemePreset(), undefined, {
    shallow: true, initOnMounted: true, writeDefaults: false,
    serializer: {
      read(text) {
        try {
          const saved = JSON.parse(text)
          const preset = parseThemePreset(saved)
          // Before Nova became the default, a reset persisted New York just
          // like an explicit selection. Migrate only that old, unedited state.
          if (!("defaultStyle" in saved) && preset.style === "new-york" && preset.palette === "original" && !isCustomTheme(preset))
            return createThemePreset()
          return preset
        } catch { return createThemePreset() }
      },
      write: value => JSON.stringify({ ...value, defaultStyle: DEFAULT_THEME_STYLE }),
    },
  })
  const style = computed(() => themeStyles.find(item => item.id === preset.value.style)!)
  const palette = computed(() => themePalettes.find(item => item.id === preset.value.palette)!)
  const custom = computed(() => isCustomTheme(preset.value))
  const parameters = computed(() => ({ ...themeDefaults(style.value), ...preset.value.parameters }))
  const colors = computed(() => {
    const values = { ...palette.value[mode.value], ...themeColorOverrides(preset.value, mode.value) }
    return Object.fromEntries(Object.entries(values).map(([token, value]) => [token, displayHex(value)]))
  })
  function loadRules() {
    if (typeof document === "undefined" || document.querySelector("link[data-sv-theme-presets]")) return
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = withBase("/component-presets.css")
    link.setAttribute("data-sv-theme-presets", "")
    link.addEventListener("error", () => {
      link.remove()
      report("主题样式加载失败，请重新选择风格")
    }, { once: true })
    document.head.append(link)
  }
  watch(preset, value => {
    applyThemePreset(value)
    if (!isDefaultTheme(value)) loadRules()
  }, { immediate: true, flush: "sync" })

  function setParameter<K extends keyof ThemeParameters>(key: K, value: ThemeParameters[K]) {
    preset.value = parseThemePreset({ ...preset.value, parameters: { ...preset.value.parameters, [key]: value } })
  }
  function setColor(token: string, value: string) {
    const scheme = mode.value
    const edits = { ...preset.value.colors[scheme] }
    delete edits[token]
    const next = { ...preset.value, colors: { ...preset.value.colors, [scheme]: edits } }
    const fallback = themeColorOverrides(next, scheme)[token] ?? palette.value[scheme][token]
    const hex = normalizeThemeHex(value)
    if (hex !== displayHex(fallback)) edits[token] = hex
    preset.value = parseThemePreset(next)
  }
  function selectStyle(id: string) { preset.value = createThemePreset(id) }
  function selectPalette(id: string) { preset.value = createThemePreset(style.value.id, id) }
  function reset() { preset.value = createThemePreset() }
  return { preset, style, palette, parameters, colors, custom, loadRules, selectStyle, selectPalette, setColor, setParameter, reset }
}
