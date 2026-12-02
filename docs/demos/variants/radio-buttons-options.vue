<template>
  <div class="sv:grid sv:gap-2">
    <s-radio-group v-model="period" type="button" :options="periods" aria-label="统计周期" />
    <output class="sv:text-sm sv:text-muted-foreground">当前周期：{{ period }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SRadioGroup } from "@icecreamqaq/shadcn/radio-group"

const period = ref("周")
const periods = ["日", "周", "月"].map(value => ({ value, label: value }))
</script>
