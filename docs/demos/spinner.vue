<template>
  <div class="loading" role="status">
    <s-spinner aria-hidden="true" />
    <span>正在同步文件…</span>
  </div>
</template>

<script setup lang="ts">
import { SSpinner } from '@icecreamqaq/shadcn/spinner'
</script>

<style scoped>
.loading { display: inline-flex; align-items: center; gap: 0.5rem; }
</style>
