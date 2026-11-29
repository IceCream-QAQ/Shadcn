<template>
  <s-navigation-menu aria-label="开发资源">
    <s-navigation-menu-list>
      <s-navigation-menu-item>
        <s-navigation-menu-trigger>Vue 资源</s-navigation-menu-trigger>
        <s-navigation-menu-content>
          <div class="links">
            <s-navigation-menu-link href="https://cn.vuejs.org/guide/introduction.html">Vue 指南</s-navigation-menu-link>
            <s-navigation-menu-link href="https://cn.vuejs.org/api/">Vue API 手册</s-navigation-menu-link>
          </div>
        </s-navigation-menu-content>
      </s-navigation-menu-item>
      <s-navigation-menu-item>
        <s-navigation-menu-link href="https://cn.vite.dev/guide/" :class="navigationMenuTriggerStyle()">
          Vite 指南
        </s-navigation-menu-link>
      </s-navigation-menu-item>
    </s-navigation-menu-list>
  </s-navigation-menu>
</template>

<script setup lang="ts">
import { SNavigationMenu, SNavigationMenuContent, SNavigationMenuItem, SNavigationMenuLink, SNavigationMenuList, SNavigationMenuTrigger, navigationMenuTriggerStyle } from '@icecreamqaq/shadcn/navigation-menu'
</script>

<style scoped>
.links { display: grid; gap: .25rem; width: 12rem; padding: .375rem; }
</style>
