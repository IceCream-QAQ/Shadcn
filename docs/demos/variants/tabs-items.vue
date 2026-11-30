<template>
  <s-tabs :items="items" default-value="overview" aria-label="工作区信息" />
</template>

<script setup lang="ts">
import { STabs } from '@icecreamqaq/shadcn/tabs'

const items = [
  { value: 'overview', label: '概览', content: '设计资源与组件使用情况。' },
  { value: 'updates', label: '更新', content: '本周更新了导航与分页示例。' },
]
</script>
