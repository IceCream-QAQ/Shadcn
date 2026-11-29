<template>
  <div class="shortcuts">
    <span>撤销</span>
    <s-kbd-group aria-label="Control 加 Z"><s-kbd>Ctrl</s-kbd><s-kbd>Z</s-kbd></s-kbd-group>
    <span>重做</span>
    <s-kbd-group aria-label="Control 加 Shift 加 Z"><s-kbd>Ctrl</s-kbd><s-kbd>Shift</s-kbd><s-kbd>Z</s-kbd></s-kbd-group>
  </div>
</template>

<script setup lang="ts">
import { SKbd, SKbdGroup } from '@icecreamqaq/shadcn/kbd'
</script>

<style scoped>
.shortcuts { display: grid; grid-template-columns: auto auto; align-items: center; gap: 0.75rem 1.5rem; }
</style>
