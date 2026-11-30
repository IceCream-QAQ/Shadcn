<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import type { ChartConfig } from "./index.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import { useChart } from "./index.js"

defineOptions({ name: "SChartLegendContent" })

const props = withDefaults(defineProps<{
  hideIcon?: boolean
  nameKey?: string
  verticalAlign?: "bottom" | "top"
  renderItem?: RenderContent<{ seriesKey: string; config: ChartConfig[string] }>
  class?: HTMLAttributes["class"]
}>(), {
  verticalAlign: "bottom",
})

const { config } = useChart()
</script>

<template>
  <div
    data-sv-ui
    :class="cn(
      'sv:flex sv:items-center sv:justify-center sv:gap-4',
      verticalAlign === 'top' ? 'sv:pb-3' : 'sv:pt-3',
      props.class,
    )"
  >
    <div
      data-sv-ui
      v-for="(itemConfig, key) in config"
      :key="nameKey ? nameKey + '-' + key : key"
      :class="cn(
        'sv:[&>svg]:text-muted-foreground sv:flex sv:items-center sv:gap-1.5 sv:[&>svg]:h-3 sv:[&>svg]:w-3',
      )"
    >
      <slot name="item" :series-key="key" :config="itemConfig">
        <ContentOutlet v-if="renderItem != null" :content="renderItem" :scope="{ seriesKey: key, config: itemConfig }" />
        <template v-else>
          <component :is="itemConfig.icon" v-if="itemConfig.icon && !hideIcon" />
          <div
            data-sv-ui
            v-else
            class="sv:h-2 sv:w-2 sv:shrink-0 sv:rounded-xs"
            :style="{
              backgroundColor: itemConfig.color ?? `var(--sv-color-${key})`,
            }"
          />

          <component :is="itemConfig.label" v-if="itemConfig.label && typeof itemConfig.label !== 'string'" />
          <template v-else>{{ itemConfig.label }}</template>
        </template>
      </slot>
    </div>
  </div>
</template>
