<template>
  <s-navigation-menu aria-label="开发资源">
    <s-sub-menu value="vue" label="Vue 资源">
      <s-menu-item value="guide" href="https://cn.vuejs.org/guide/introduction.html" label="Vue 指南" />
      <s-menu-item value="api" href="https://cn.vuejs.org/api/" label="Vue API 手册" />
    </s-sub-menu>
    <s-menu-item value="vite" href="https://cn.vite.dev/guide/" label="Vite 指南" />
  </s-navigation-menu>
</template>

<script setup lang="ts">
import { SNavigationMenu, SMenuItem, SSubMenu } from '@icecreamqaq/shadcn/navigation-menu'
</script>
