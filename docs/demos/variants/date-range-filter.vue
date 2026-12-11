<template>
  <s-date-range-picker v-model="period" locale="zh-CN" aria-label="账单日期范围" />
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { SDateRangePicker, type DatePickerRange } from '@icecreamqaq/shadcn/date-picker'

const period = shallowRef<DatePickerRange | null>(null)
</script>
