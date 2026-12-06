<template>
  <s-navigation-menu :options="options" aria-label="文档导航" />
</template>

<script setup lang="ts">
import { SNavigationMenu, type MenuOption } from '@icecreamqaq/shadcn/navigation-menu'

const options: MenuOption[] = [
  { key: 'guide', label: '使用指南', children: [
    { key: 'start', label: '快速开始', href: '/guide/getting-started' },
    { key: 'state', label: '状态与渲染', href: '/guide/component-api' },
  ] },
  { key: 'home', label: '组件总览', href: '/components/' },
]
</script>
