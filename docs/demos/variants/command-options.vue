<template>
  <s-command :options="options" :auto-focus="false" placeholder="搜索文档…" aria-label="搜索文档">
    <template #empty>没有匹配的命令</template>
  </s-command>
</template>

<script setup lang="ts">
import { SCommand } from '@icecreamqaq/shadcn/command'

const options = [
  { label: '文档', options: [
    { value: 'guide', label: '快速上手', shortcut: 'G', textValue: '快速上手 guide' },
    { value: 'api', label: '组件 API', textValue: '组件 api' },
  ] },
]
</script>
