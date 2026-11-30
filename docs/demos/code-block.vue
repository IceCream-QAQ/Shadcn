<template>
  <s-code-block class="sample" title="示例.ts" line-numbers>
    <template #actions><s-code-block-copy-button :value="source" /></template>
    {{ source }}
  </s-code-block>
</template>

<script setup lang="ts">
import { SCodeBlock, SCodeBlockCopyButton } from '@icecreamqaq/shadcn/code-block'

const source = 'const title = "组件文档"\nconsole.log(title)'
</script>

<style scoped>
.sample { max-width: 24rem; }
</style>
