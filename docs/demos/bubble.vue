<template>
  <s-bubble-group class="conversation">
    <s-bubble variant="muted">周三几点开始评审？</s-bubble>
    <s-bubble align="end">
      下午两点，会议室已经订好。
      <template #reactions><span aria-label="1 人赞同">👍 1</span></template>
    </s-bubble>
  </s-bubble-group>
</template>

<script setup lang="ts">
import { SBubble, SBubbleGroup } from '@icecreamqaq/shadcn/bubble'
</script>

<style scoped>
.conversation { width: min(100%, 23rem); }
</style>
