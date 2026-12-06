<template>
  <s-card title="访问量" :description="period + ' · 桌面与移动端'">
    <template #actions><s-select v-model="period" size="sm" :options="periodOptions" aria-label="访问统计周期" /></template>
    <s-chart-container class="show-chart" :config="series" legend role="img" :aria-label="summary">
      <vis-xy-container :data="traffic" style="height: 146px" :y-domain="[0, undefined]" :duration="0">
        <vis-grouped-bar :x="indexOfPoint" :y="values" :color="colors" :group-padding=".2" :bar-padding=".08" />
        <vis-axis type="x" :tick-values="ticks" :tick-format="labelTick" :grid-line="false" :domain-line="false" :tick-line="false" />
        <s-chart-tooltip v-if="triggers" :triggers="triggers" />
      </vis-xy-container>
    </s-chart-container>
  </s-card>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from 'vue'
import { GroupedBar } from '@unovis/ts/components/grouped-bar'
import VisAxis from '@unovis/vue/components/axis'
import VisGroupedBar from '@unovis/vue/components/grouped-bar'
import VisXyContainer from '@unovis/vue/containers/xy-container'
import { SCard } from '@icecreamqaq/shadcn/card'
import { SChartContainer, SChartTooltip, SChartTooltipContent, componentToString, type ChartConfig } from '@icecreamqaq/shadcn/chart'
import { SSelect } from '@icecreamqaq/shadcn/select'

const series = {
  desktop: { label: '桌面端', color: 'var(--sv-primary)' },
  mobile: { label: '移动端', color: 'color-mix(in srgb, var(--sv-primary) 32%, var(--sv-muted))' },
} satisfies ChartConfig
const colors = ['var(--sv-color-desktop)', 'var(--sv-color-mobile)']
const periods = ['近 7 月', '近 30 天', '近 7 天'] as const
const period = ref<typeof periods[number]>('近 7 月')
const periodOptions = periods.map(value => ({ label: value, value }))
const data: Record<typeof period.value, [string, number, number][]> = {
  '近 7 月': [['6月', 1860, 800], ['7月', 2450, 1360], ['8月', 1920, 990], ['9月', 2750, 1680], ['10月', 2200, 1440], ['11月', 2950, 1990], ['12月', 2680, 1730]],
  '近 30 天': [['1–5', 340, 210], ['6–10', 390, 320], ['11–15', 475, 310], ['16–20', 410, 240], ['21–25', 530, 360], ['26–30', 460, 290]],
  '近 7 天': [['一', 82, 37], ['二', 116, 68], ['三', 74, 49], ['四', 138, 76], ['五', 122, 67], ['六', 89, 92], ['日', 66, 85]],
}
const traffic = computed(() => data[period.value].map(([label, desktop, mobile]) => ({ label, desktop, mobile })))
type Point = typeof traffic.value[number]
const values = [(point: Point) => point.desktop, (point: Point) => point.mobile]
const indexOfPoint = (_: Point, index: number) => index
const ticks = computed(() => traffic.value.map(indexOfPoint))
const labelTick = (tick: number | Date) => traffic.value[Number(tick)]?.label ?? ''
const summary = computed(() => traffic.value.map(p => `${p.label}，桌面 ${p.desktop}，移动 ${p.mobile}`).join('。'))

const triggers = shallowRef<Record<string, (point: Point, index: number) => string>>()
onMounted(() => {
  const tooltip = componentToString(series, SChartTooltipContent, { labelKey: 'label' })
  if (tooltip) triggers.value = { [GroupedBar.selectors.bar]: tooltip }
})
</script>
