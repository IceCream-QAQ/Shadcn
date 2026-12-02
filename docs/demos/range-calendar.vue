<template>
  <div class="sv:grid sv:gap-2">
    <s-range-calendar v-model="range" locale="zh-CN" calendar-label="出行日期">
      <template #day="{ dayValue, selectionStart, selectionEnd }">
        <strong v-if="selectionStart || selectionEnd">{{ dayValue }}</strong>
        <span v-else>{{ dayValue }}</span>
      </template>
    </s-range-calendar>
    <output>{{ range.start?.toString() ?? "出发日期" }} — {{ range.end?.toString() ?? "返程日期" }}</output>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from "vue"
import { today, getLocalTimeZone } from "@internationalized/date"
import type { DateRange } from "reka-ui"
import { SRangeCalendar } from "@icecreamqaq/shadcn/range-calendar"

const start = today(getLocalTimeZone())
const range = shallowRef<DateRange>({ start, end: start.add({ days: 3 }) })
</script>
