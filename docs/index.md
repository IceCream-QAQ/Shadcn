---
layout: page
sidebar: false
pageClass: docs-home-page
title: Shadcn for Vue · 组件文档
description: 试用 Vue 3 组件与场景示例，按用途浏览组件目录，查阅源码与 TypeScript API。
---

<docs-home />

<script setup>
import { defineAsyncComponent } from 'vue'

const DocsHome = defineAsyncComponent(() => import('./.vitepress/theme/DocsHome.vue'))
</script>
