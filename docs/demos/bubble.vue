<template>
  <div class="conversation">
    <s-bubble variant="muted">周三几点开始评审？</s-bubble>
    <s-bubble align="end">
      下午两点，会议室已经订好。
      <template #reactions><span aria-label="1 人赞同">👍 1</span></template>
    </s-bubble>
  </div>
</template>

<script setup lang="ts">
import { SBubble } from '@icecreamqaq/shadcn/bubble'
</script>

<style scoped>
.conversation { display: flex; flex-direction: column; gap: .5rem; width: min(100%, 23rem); }
</style>
