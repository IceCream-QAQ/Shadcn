<template>
  <s-date-picker v-model="date" :min-value="earliest" locale="zh-CN" placeholder="选择预约日期" />
</template>

<script setup lang="ts">
import { shallowRef } from "vue"
import { getLocalTimeZone, today, type DateValue } from "@internationalized/date"
import { SDatePicker } from "@icecreamqaq/shadcn/date-picker"

const date = shallowRef<DateValue>()
const earliest = today(getLocalTimeZone())
</script>
