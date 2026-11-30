<template>
  <s-context-menu :options="options">
    <template #trigger><button type="button" class="sv:rounded-md sv:border sv:border-dashed sv:p-4">右键管理文件</button></template>
  </s-context-menu>
</template>

<script setup lang="ts">
import { SContextMenu, type MenuOption } from '@icecreamqaq/shadcn/context-menu'

const options: MenuOption[] = [
  { key: 'watch', label: '关注更新', type: 'checkbox' },
  { key: 'links', label: '相关页面', children: [
    { key: 'usage', label: '使用指南', href: '/guide/getting-started' },
  ] },
]
</script>
