<template>
  <s-code-block title="发布配置" :lines="lines" line-numbers :start-line="12">
    <template #token="{ token }"><strong>{{ token.content }}</strong></template>
  </s-code-block>
</template>

<script setup lang="ts">
import { SCodeBlock, type CodeBlockLineData } from '@icecreamqaq/shadcn/code-block'

const lines: CodeBlockLineData[] = [
  { variant: 'removed', text: "mode: 'draft'" },
  { variant: 'added', tokens: [{ content: "mode: 'release'" }] },
]
</script>
