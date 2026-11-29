<template>
  <s-code-block class="sample">
    <s-code-block-header>
      <s-code-block-title>示例.ts</s-code-block-title>
      <s-code-block-actions><s-code-block-copy-button :value="source" /></s-code-block-actions>
    </s-code-block-header>
    <s-code-block-content line-numbers>{{ source }}</s-code-block-content>
  </s-code-block>
</template>

<script setup lang="ts">
import {
  SCodeBlock, SCodeBlockActions, SCodeBlockContent, SCodeBlockCopyButton, SCodeBlockHeader, SCodeBlockTitle,
} from '@icecreamqaq/shadcn/code-block'

const source = 'const title = "组件文档"\nconsole.log(title)'
</script>

<style scoped>
.sample { max-width: 24rem; }
</style>
