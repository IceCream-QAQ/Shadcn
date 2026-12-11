import { neutralColors, paletteDefinitions } from "./palette-data.js"

export interface ThemePalette {
  id: string
  title: string
  label: string
  group: "base" | "accent"
  swatch: string
  light: Record<string, string>
  dark: Record<string, string>
}

export interface ThemeStyle {
  id: string
  title: string
  description: string
  palette: string
  /** Root corner radius in CSS pixels at the default 16 px root font size. */
  radius: number
  fontFamily: string
  headingFamily: string
}

// The Create registry merges an accent palette over the selected base.
// Our standalone palette choices use its default Neutral base for missing tokens.
export const themePalettes: ThemePalette[] = paletteDefinitions.map(({ overrides, ...metadata }) => ({
  ...metadata,
  light: {
    success: "#18744a", "success-foreground": "#ffffff", warning: "#925700", "warning-foreground": "#ffffff",
    info: "#2161a5", "info-foreground": "#ffffff", ...neutralColors.light, ...overrides.light,
  },
  dark: {
    success: "#6bd59a", "success-foreground": "#10241a", warning: "#edbd61", "warning-foreground": "#302108",
    info: "#85bbfa", "info-foreground": "#102338", ...neutralColors.dark, ...overrides.dark,
  },
}))

const systemSans = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
const inter = '"SV Inter", "Inter Variable", Inter, ' + systemSans
const figtree = '"SV Figtree", "Figtree Variable", Figtree, ' + systemSans
const jetbrainsMono = '"SV JetBrains Mono", "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
const notoSans = '"SV Noto Sans", "Noto Sans Variable", "Noto Sans", "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
const playfairDisplay = '"SV Playfair Display", "Playfair Display Variable", "Playfair Display", Georgia, "Songti SC", SimSun, serif'

// Create presets and font choices:
// https://github.com/unovue/shadcn-vue/blob/eba11c3b87259a46826c6372bb794ef7fcc98127/apps/v4/registry/config.ts
// The upstream useDesignSystemProvider locks Lyra and Sera to radius zero.
// Other styles use the base theme's 0.625rem root radius and style-specific component rounding.
export const DEFAULT_THEME_STYLE = "nova"

export const themeStyles: ThemeStyle[] = [
  {
    id: DEFAULT_THEME_STYLE, title: "Nova", description: "默认风格。紧凑的间距、Inter 字体与中性灰配色。",
    palette: "neutral", radius: 10, fontFamily: inter, headingFamily: inter,
  },
  {
    id: "new-york", title: "New York", description: "经典风格，使用系统字体与多色图表。",
    palette: "original", radius: 10, fontFamily: systemSans, headingFamily: systemSans,
  },
  {
    id: "vega", title: "Vega", description: "经典的中性色、细边框与中等圆角。",
    palette: "neutral", radius: 10, fontFamily: inter, headingFamily: inter,
  },
  {
    id: "maia", title: "Maia", description: "柔和的大圆角、宽松的留白与 Figtree 字体。",
    palette: "neutral", radius: 10, fontFamily: figtree, headingFamily: figtree,
  },
  {
    id: "lyra", title: "Lyra", description: "直角边框搭配等宽字体，呈现清晰的网格感。",
    palette: "neutral", radius: 0, fontFamily: jetbrainsMono, headingFamily: jetbrainsMono,
  },
  {
    id: "mira", title: "Mira", description: "紧凑的字号和控件，适合信息密集的工作界面。",
    palette: "neutral", radius: 10, fontFamily: inter, headingFamily: inter,
  },
  {
    id: "luma", title: "Luma", description: "大圆角、半透明表面与轻盈的层次。",
    palette: "neutral", radius: 10, fontFamily: inter, headingFamily: inter,
  },
  {
    id: "sera", title: "Sera", description: "褐灰底色、直角轮廓与衬线标题组成编辑式排版。",
    palette: "taupe", radius: 0, fontFamily: notoSans, headingFamily: playfairDisplay,
  },
  {
    id: "rhea", title: "Rhea", description: "圆润的按钮与卡片，配合细腻的留白。",
    palette: "neutral", radius: 10, fontFamily: inter, headingFamily: inter,
  },
]
