<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ChartConfig } from "./index.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import { cn } from "../../lib/cn.js"
import { computed } from "vue"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"

defineOptions({ name: "SChartTooltipContent" })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  renderItem?: RenderContent<{ seriesKey: string; value: unknown; config: ChartConfig[string]; color?: string }>
  hideLabel?: boolean
  hideIndicator?: boolean
  indicator?: "line" | "dot" | "dashed"
  nameKey?: string
  labelKey?: string
  labelFormatter?: (d: number | Date) => string
  payload?: Record<string, any>
  config?: ChartConfig
  class?: HTMLAttributes["class"]
  color?: string
  x?: number | Date
}>(), {
  payload: () => ({}),
  config: () => ({}),
  indicator: "dot",
})

const { locale } = useComponentLocale(() => props.locale)

const payload = computed(() => {
  return Object.entries(props.payload).map(([key, value]) => {
    // const key = `${props.nameKey || item.name || item.dataKey || "value"}`
    const itemConfig = props.config[key]
    const indicatorColor = props.config[key]?.color ?? props.payload.fill

    return { key, value, itemConfig, indicatorColor }
  }).filter(i => i.itemConfig)
})

const nestLabel = computed(() => Object.keys(props.payload).length === 1 && props.indicator !== "dot")
const tooltipLabel = computed(() => {
  if (props.hideLabel)
    return null
  if (props.labelFormatter && props.x !== undefined) {
    return props.labelFormatter(props.x)
  }
  const label = props.labelKey ? props.config[props.labelKey]?.label || props.payload[props.labelKey] : props.x
  return label instanceof Date ? label.toLocaleDateString(locale.value) : typeof label === "number" ? label.toLocaleString(locale.value) : label
})
</script>

<template>
  <div
    data-sv-ui
    :class="cn(
      'sv:border-border/50 sv:bg-background sv:grid sv:min-w-[8rem] sv:items-start sv:gap-1.5 sv:rounded-lg sv:border sv:px-2.5 sv:py-1.5 sv:text-xs sv:shadow-xl',
      props.class,
    )"
  >
    <slot :items="payload" :label="tooltipLabel">
      <div data-sv-ui v-if="!nestLabel && tooltipLabel" class="sv:font-medium">
        {{ tooltipLabel }}
      </div>
      <div data-sv-ui class="sv:grid sv:gap-1.5">
        <div
          data-sv-ui
          v-for="{ value, itemConfig, indicatorColor, key } in payload"
          :key="key"
          :class="
            cn('sv:[&>svg]:text-muted-foreground sv:flex sv:w-full sv:flex-wrap sv:items-stretch sv:gap-2 sv:[&>svg]:h-2.5 sv:[&>svg]:w-2.5',
               indicator === 'dot' && 'sv:items-center')"
        >
          <slot name="item" :series-key="key" :value="value" :config="itemConfig" :color="indicatorColor">
            <ContentOutlet v-if="renderItem != null" :content="renderItem" :scope="{ seriesKey: key, value, config: itemConfig, color: indicatorColor }" />
            <template v-else>
              <component :is="itemConfig.icon" v-if="itemConfig?.icon" />
              <template v-else-if="!hideIndicator">
                <div
                  data-sv-ui
                  :class="cn(
                    'sv:shrink-0 sv:rounded-xs sv:border-(--sv-color-border) sv:bg-(--sv-color-bg)',
                    {
                      'sv:h-2.5 sv:w-2.5': indicator === 'dot',
                      'sv:w-1': indicator === 'line',
                      'sv:w-0 sv:border-[1.5px] sv:border-dashed sv:bg-transparent':
                        indicator === 'dashed',
                      'sv:my-0.5': nestLabel && indicator === 'dashed',
                    },
                  )"
                  :style="{
                    '--sv-color-bg': indicatorColor,
                    '--sv-color-border': indicatorColor,
                  }"
                />
              </template>

              <div data-sv-ui :class="cn('sv:flex sv:flex-1 sv:justify-between sv:leading-none', nestLabel ? 'sv:items-end' : 'sv:items-center')">
                <div data-sv-ui class="sv:grid sv:gap-1.5">
                  <div data-sv-ui v-if="nestLabel" class="sv:font-medium">
                    {{ tooltipLabel }}
                  </div>
                  <span data-sv-ui class="sv:text-muted-foreground">
                    {{ itemConfig?.label || value }}
                  </span>
                </div>
                <span data-sv-ui v-if="value != null" class="sv:text-foreground sv:font-mono sv:font-medium sv:tabular-nums">
                  {{ value.toLocaleString(locale) }}
                </span>
              </div>
            </template>
          </slot>
        </div>
      </div>
    </slot>
  </div>
</template>
