<template>
  <div class="shortcuts">
    <span>撤销</span>
    <s-kbd :keys="['Ctrl', 'Z']" aria-label="Control 加 Z" />
    <span>重做</span>
    <s-kbd :keys="['Ctrl', 'Shift', 'Z']" aria-label="Control 加 Shift 加 Z" />
  </div>
</template>

<script setup lang="ts">
import { SKbd } from '@icecreamqaq/shadcn/kbd'
</script>

<style scoped>
.shortcuts { display: grid; grid-template-columns: auto auto; align-items: center; gap: 0.75rem 1.5rem; }
</style>
