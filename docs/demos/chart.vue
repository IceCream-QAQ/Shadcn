<template>
  <figure class="traffic">
    <figcaption>工作日访问人数</figcaption>
    <s-chart-container :config="config" role="img" aria-label="周一至周五分别有 38、52、46、67 和 58 人访问">
      <vis-xy-container :data="visits" :height="160" :y-domain="[0, 80]">
        <vis-grouped-bar :x="x" :y="y" color="var(--sv-color-visits)" :group-padding="0.35" />
        <vis-axis type="x" :tick-values="visits.map(x)" :tick-format="formatDay" :grid-line="false" />
        <vis-axis type="y" :tick-values="[0, 40, 80]" />
      </vis-xy-container>
      <s-chart-legend-content>
        <template #item="{ config: series }"><span :style="{ color: series.color }">●</span> {{ series.label }}</template>
      </s-chart-legend-content>
    </s-chart-container>
  </figure>
</template>

<script setup lang="ts">
import VisAxis from '@unovis/vue/components/axis'
import VisGroupedBar from '@unovis/vue/components/grouped-bar'
import VisXyContainer from '@unovis/vue/containers/xy-container'
import { SChartContainer, SChartLegendContent, type ChartConfig } from '@icecreamqaq/shadcn/chart'

const visits = [38, 52, 46, 67, 58].map((count, day) => ({ day, count }))
const weekdays = ['周一', '周二', '周三', '周四', '周五']
const config = {
  visits: { label: '访问人数', color: 'var(--sv-primary)' },
} satisfies ChartConfig
const x = (row: typeof visits[number]) => row.day
const y = (row: typeof visits[number]) => row.count
const formatDay = (tick: number | Date) => weekdays[Number(tick)] ?? ''
</script>

<style scoped>
.traffic { width: min(100%, 26rem); margin: 0; }
figcaption { margin-bottom: 0.75rem; font-weight: 600; }
</style>
