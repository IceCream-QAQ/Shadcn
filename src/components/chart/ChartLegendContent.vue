<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { computed, onMounted, ref } from "vue"
import { useChart } from "./index.js"

defineOptions({ name: "SChartLegendContent" })

const props = withDefaults(defineProps<{
  hideIcon?: boolean
  nameKey?: string
  verticalAlign?: "bottom" | "top"
  // payload?: any[]
  class?: HTMLAttributes["class"]
}>(), {
  verticalAlign: "bottom",
})

const { id, config } = useChart()

const payload = computed(() => Object.entries(config.value).map(([key, value]) => {
  return {
    key: props.nameKey || key,
    itemConfig: value,
  }
}))

const containerSelector = ref("")
onMounted(() => {
  containerSelector.value = `[data-chart="chart-${id}"]>[data-vis-xy-container]`
})
</script>

<template>
  <div
    data-sv-ui
    v-if="containerSelector"
    :class="cn(
      'sv:flex sv:items-center sv:justify-center sv:gap-4',
      verticalAlign === 'top' ? 'sv:pb-3' : 'sv:pt-3',
      props.class,
    )"
  >
    <div
      data-sv-ui
      v-for="{ key, itemConfig } in payload"
      :key="key"
      :class="cn(
        'sv:[&>svg]:text-muted-foreground sv:flex sv:items-center sv:gap-1.5 sv:[&>svg]:h-3 sv:[&>svg]:w-3',
      )"
    >
      <component :is="itemConfig.icon" v-if="itemConfig.icon" />
      <div
        data-sv-ui
        v-else
        class="sv:h-2 sv:w-2 sv:shrink-0 sv:rounded-xs"
        :style="{
          backgroundColor: itemConfig?.color,
        }"
      />

      {{ itemConfig.label }}
    </div>
  </div>
</template>
