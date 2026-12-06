<template>
  <s-breadcrumb aria-label="文档位置" :items="items">
    <template #separator>/</template>
  </s-breadcrumb>
</template>

<script setup lang="ts">
import { SBreadcrumb } from '@icecreamqaq/shadcn/breadcrumb'

const items = [
  { value: 'docs', label: '组件总览', href: '/components/' },
  { value: 'path', label: '面包屑' },
]
</script>
