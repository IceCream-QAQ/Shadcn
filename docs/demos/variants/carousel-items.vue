<template>
  <s-carousel :items="items" aria-label="会议日程" previous-label="上一项" next-label="下一项" class="schedule">
    <template #item="{ item }"><div class="sv:rounded-md sv:bg-muted sv:p-6">{{ item.label }}</div></template>
  </s-carousel>
</template>

<script setup lang="ts">
import { SCarousel } from '@icecreamqaq/shadcn/carousel'

const items = [
  { value: 'monday', label: '周一 · 需求讨论' },
  { value: 'friday', label: '周五 · 版本发布' },
]
</script>

<style scoped>
.schedule { width: min(calc(100% - 6rem), 24rem); margin-inline: auto; }
</style>
