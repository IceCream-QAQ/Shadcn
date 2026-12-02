<template>
  <div class="sv:grid sv:gap-2">
    <s-checkbox-group v-model="days" type="button" :options="workdays" aria-label="排班日期" />
    <output class="sv:text-sm sv:text-muted-foreground">排班日期：{{ days.join('、') || '未选择' }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"

const days = ref(["周一", "周三"])
const workdays = ["周一", "周二", "周三", "周四", "周五"].map(value => ({ value, label: value }))
</script>
