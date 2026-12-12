<script lang="ts">
import type { HTMLAttributes } from "vue"
import type { ChartConfig } from "./index.js"
import { cn } from "../../lib/cn.js"
import { useId } from "reka-ui"
import { computed, toRefs } from "vue"
import { provideChartContext } from "./index.js"
import { createReusableTemplate } from "@vueuse/core"
import ChartLegendContent from "./ChartLegendContent.vue"
import ChartStyle from "./ChartStyle.vue"
</script>

<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
defineOptions({ name: "SChartContainer", inheritAttrs: false })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  legend?: boolean | "top" | "bottom"
  legendProps?: InstanceType<typeof ChartLegendContent>["$props"]
  id?: HTMLAttributes["id"]
  class?: HTMLAttributes["class"]
  config: ChartConfig
  cursor?: boolean
}>(), { legend: undefined })
useComponentLocale(() => props.locale)
const [DefineLegend, Legend] = createReusableTemplate()

const slots = defineSlots<{
  legend?(props: { config: ChartConfig }): any
  "legend-item"?(props: { seriesKey: string; config: ChartConfig[string] }): any
  default(props: { id: string, config: ChartConfig }): any
}>()

const showLegend = () => props.legend ?? !!(slots.legend || slots["legend-item"] || props.legendProps)
const legendOnTop = () => props.legend === "top" || (props.legend !== "bottom" && props.legendProps?.verticalAlign === "top")
const { config } = toRefs(props)
const uniqueId = useId()
const chartId = computed(() => `chart-${props.id || uniqueId.replace(/:/g, "")}`)

provideChartContext({
  id: uniqueId,
  config,
})
</script>

<template>
  <DefineLegend>
    <slot name="legend" :config="config"><ChartLegendContent v-bind="legendProps" :vertical-align="legendOnTop() ? 'top' : 'bottom'">
      <template v-if="slots['legend-item']" #item="scope"><slot name="legend-item" v-bind="scope" /></template>
    </ChartLegendContent></slot>
  </DefineLegend>
  <div
    data-sv-ui
    v-bind="$attrs"
    data-slot="chart"
    :data-chart="chartId"
    :class="cn(
      `sv:[&_.tick_text]:!fill-muted-foreground sv:[&_.tick_line]:!stroke-border/50 sv:[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border sv:[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border sv:[&_.recharts-radial-bar-background-sector]:fill-muted sv:[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted sv:[&_.recharts-reference-line_[stroke='#ccc']]:stroke-border sv:flex sv:flex-col sv:aspect-video sv:justify-center sv:text-xs sv:[&_.recharts-dot[stroke='#fff']]:stroke-transparent sv:[&_.recharts-layer]:outline-hidden sv:[&_.recharts-sector]:outline-hidden sv:[&_.recharts-sector[stroke='#fff']]:stroke-transparent sv:[&_.recharts-surface]:outline-hidden sv:[&_[data-vis-xy-container]]:h-full sv:[&_[data-vis-single-container]]:h-full sv:h-full sv:[&_[data-vis-xy-container]]:w-full sv:[&_[data-vis-single-container]]:w-full sv:w-full `,
      props.class,
    )"
    :style="{
      '--vis-tooltip-padding': '0px',
      '--vis-tooltip-background-color': 'transparent',
      '--vis-tooltip-border-color': 'transparent',
      '--vis-tooltip-text-color': 'none',
      '--vis-tooltip-shadow-color': 'none',
      '--vis-tooltip-backdrop-filter': 'none',
      '--vis-crosshair-circle-stroke-color': '#0000',
      '--vis-crosshair-line-stroke-width': cursor ? '1px' : '0px',
      '--vis-font-family': 'var(--sv-font-sans)',
    }"
  >
    <Legend v-if="showLegend() && legendOnTop()" />
    <slot :id="uniqueId" :config="config" />
    <Legend v-if="showLegend() && !legendOnTop()" />
    <ChartStyle :id="chartId" />
  </div>
</template>
