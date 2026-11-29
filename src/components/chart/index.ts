import type { Component, Ref } from "vue"
import { createContext } from "reka-ui"

export { default as SChartContainer, default as ChartContainer } from "./ChartContainer.vue"
export { default as SChartLegendContent, default as ChartLegendContent } from "./ChartLegendContent.vue"
export { default as SChartTooltipContent, default as ChartTooltipContent } from "./ChartTooltipContent.vue"
export { componentToString } from "./utils.js"

// Format: { THEME_NAME: CSS_SELECTOR }
export const THEMES = { light: "", dark: ".sv-dark" } as const

export type ChartConfig = {
  [k in string]: {
    label?: string | Component
    icon?: string | Component
  } & (
    | { color?: string, theme?: never }
    | { color?: never, theme: Record<keyof typeof THEMES, string> }
  )
}

interface ChartContextProps {
  id: string
  config: Ref<ChartConfig>
}

export const [useChart, provideChartContext] = createContext<ChartContextProps>("Chart")

export { default as SChartCrosshair, default as ChartCrosshair } from "@unovis/vue/components/crosshair"
export { default as SChartTooltip, default as ChartTooltip } from "@unovis/vue/components/tooltip"
