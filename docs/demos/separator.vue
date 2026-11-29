<template>
  <div class="release">
    <strong>发布记录</strong>
    <s-separator :decorative="false" />
    <div class="details">
      <span>版本 1.2</span>
      <s-separator orientation="vertical" />
      <span>已上线</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SSeparator } from '@icecreamqaq/shadcn/separator'
</script>

<style scoped>
.release { display: grid; gap: 0.75rem; width: min(100%, 18rem); }
.details { display: flex; height: 1.25rem; align-items: center; gap: 0.75rem; }
</style>
