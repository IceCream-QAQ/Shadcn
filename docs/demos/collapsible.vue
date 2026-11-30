<template>
  <s-collapsible v-model:open="open" class="sv:grid sv:gap-3">
    <template #trigger><s-button variant="outline">{{ open ? '收起' : '查看' }}附件清单</s-button></template>
    <ul class="sv:grid sv:gap-2 sv:text-sm">
      <li>交互规范.pdf</li>
      <li>设计交付说明.md</li>
      <li>组件清单.xlsx</li>
    </ul>
  </s-collapsible>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCollapsible } from '@icecreamqaq/shadcn/collapsible'

const open = ref(false)
</script>
