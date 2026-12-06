---
layout: page
title: 组件总览
description: 按名称和用途查找 Vue 组件，体验交互示例，查看用法与类型。
---

<component-directory />

<script setup>
import { defineAsyncComponent } from 'vue'

const ComponentDirectory = defineAsyncComponent(() => import('../.vitepress/theme/Directory.vue'))
</script>
