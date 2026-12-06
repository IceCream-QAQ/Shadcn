<template>
  <s-card title="每日目标" description="设置你的每日活动目标。">
    <div class="show-goal">
      <config-provider locale="zh-CN" :translations="{ numberFieldIncrement: '增加目标', numberFieldDecrement: '减少目标' }">
        <s-number-field v-model="goal" :min="200" :max="400" :step="10" :starting-value="350" disable-wheel-change aria-label="每日活动目标（千卡）" />
      </config-provider>
      <small>千卡 / 天</small>
    </div>
    <s-chart-container class="show-chart show-activity-chart" :config="config" role="img" aria-label="近 13 天的活动记录，达到目标的日期以深色显示">
      <vis-xy-container :data="activity" style="height: 70px" :y-domain="domain" :duration="0">
        <vis-grouped-bar :x="day" :y="calories" :color="barColor" :group-padding=".12" />
      </vis-xy-container>
    </s-chart-container>
    <template #footer>
      <s-button class="show-full" variant="secondary" :disabled="goal === undefined" @click="toast.success('目标已设定', { description: '每天 ' + goal + ' 千卡' })">设定目标</s-button>
    </template>
  </s-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ConfigProvider } from 'reka-ui'
import VisGroupedBar from '@unovis/vue/components/grouped-bar'
import VisXyContainer from '@unovis/vue/containers/xy-container'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'
import { SChartContainer, type ChartConfig } from '@icecreamqaq/shadcn/chart'
import { SNumberField } from '@icecreamqaq/shadcn/number-field'
import { toast } from '@icecreamqaq/shadcn/sonner'

const goal = ref<number | undefined>(350)
const activity = [400, 300, 200, 300, 200, 278, 189, 239, 300, 200, 278, 189, 349]
const config = { activity: { label: '活动消耗', color: 'var(--sv-primary)' } } satisfies ChartConfig
const domain = computed<[number, number]>(() => [0, goal.value === undefined ? Math.max(...activity) : goal.value / .7])
const day = (_: number, index: number) => index
const calories = (value: number) => value
const barColor = (value: number) => goal.value !== undefined && value >= goal.value
  ? 'var(--sv-color-activity)' : 'color-mix(in srgb, var(--sv-color-activity) 35%, transparent)'
</script>
