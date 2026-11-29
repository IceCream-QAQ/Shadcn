<template>
  <s-bubble-group class="conversation">
    <s-bubble variant="muted"><s-bubble-content>周三几点开始评审？</s-bubble-content></s-bubble>
    <s-bubble align="end"><s-bubble-content>下午两点，会议室已经订好。</s-bubble-content></s-bubble>
  </s-bubble-group>
</template>

<script setup lang="ts">
import { SBubble, SBubbleContent, SBubbleGroup } from '@icecreamqaq/shadcn/bubble'
</script>

<style scoped>
.conversation { width: min(100%, 23rem); }
</style>
