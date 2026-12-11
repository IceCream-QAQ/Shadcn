<template>
  <div class="states" aria-label="任务状态">
    <s-badge variant="success">已发布</s-badge>
    <s-badge variant="warning">审核中</s-badge>
    <s-badge variant="outline">草稿</s-badge>
    <s-badge variant="destructive">失败</s-badge>
  </div>
</template>

<script setup lang="ts">
import { SBadge } from '@icecreamqaq/shadcn/badge'
</script>

<style scoped>
.states { display: flex; flex-wrap: wrap; gap: 0.5rem; }
</style>
