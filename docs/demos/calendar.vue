<template>
  <s-calendar v-model="date" locale="zh-CN" calendar-label="活动日期" prevent-deselect>
    <template #day="{ dayValue, today: isToday }">
      <span :class="{ 'sv:underline': isToday }">{{ dayValue }}</span>
    </template>
  </s-calendar>
</template>

<script setup lang="ts">
import { shallowRef } from "vue"
import { today, getLocalTimeZone, type DateValue } from "@internationalized/date"
import { SCalendar } from "@icecreamqaq/shadcn/calendar"

const date = shallowRef<DateValue>(today(getLocalTimeZone()))
</script>
