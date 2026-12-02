<template>
  <div class="sv:grid sv:gap-2">
    <s-toggle-group v-model="status" type="single" variant="outline" :options="options" aria-label="工单状态" />
    <output class="sv:text-sm sv:text-muted-foreground">当前筛选：{{ status ?? '全部工单' }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SToggleGroup } from "@icecreamqaq/shadcn/toggle-group"

const status = ref<string | undefined>("进行中")
const options = ["待处理", "进行中", "已完成"].map(value => ({ value, label: value }))
</script>
