<template>
  <s-menubar :options="options" aria-label="视图工具" />
</template>

<script setup lang="ts">
import { SMenubar, type MenuOption } from '@icecreamqaq/shadcn/menubar'

const options: MenuOption[] = [
  { key: 'view', label: '视图', children: [
    { key: 'line', label: '显示行号', type: 'checkbox', defaultChecked: true },
    { key: 'guide', label: '组件指南', href: '/guide/component-api' },
  ] },
]
</script>
