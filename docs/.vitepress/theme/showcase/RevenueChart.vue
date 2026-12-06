<template>
  <s-chart-container class="show-chart" :config="config" role="img" aria-label="近一个月的收入总体上升">
    <vis-xy-container :data="revenue" style="height: 68px" :y-domain="[0, 64]" :svg-defs="gradient" :duration="0">
      <vis-area :x="day" :y="amount" :color="'url(#' + gradientId + ')'"
        line line-color="var(--sv-color-revenue)" :line-width="2.2" />
    </vis-xy-container>
  </s-chart-container>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import VisArea from '@unovis/vue/components/area'
import VisXyContainer from '@unovis/vue/containers/xy-container'
import { SChartContainer, type ChartConfig } from '@icecreamqaq/shadcn/chart'

const config = { revenue: { label: '收入', color: 'var(--sv-primary)' } } satisfies ChartConfig
const gradientId = 'revenue-' + useId()
const gradient = `<linearGradient id="${gradientId}" x2="0" y2="1">
  <stop offset="0" stop-color="var(--sv-color-revenue)" stop-opacity=".28" />
  <stop offset="1" stop-color="var(--sv-color-revenue)" stop-opacity="0" />
</linearGradient>`
const revenue = [14, 24, 32, 27, 23, 29, 42, 48, 45, 50, 60]
const day = (_: number, index: number) => index
const amount = (value: number) => value
</script>
