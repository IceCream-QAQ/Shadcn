<template>
  <s-message class="message">
    <s-message-avatar><s-avatar><s-avatar-fallback>林</s-avatar-fallback></s-avatar></s-message-avatar>
    <s-message-content>
      <s-message-header>林舟</s-message-header>
      <s-bubble variant="secondary"><s-bubble-content>我把评审意见整理好了。</s-bubble-content></s-bubble>
      <s-message-footer><time datetime="09:30">09:30</time></s-message-footer>
    </s-message-content>
  </s-message>
</template>

<script setup lang="ts">
import { SAvatar, SAvatarFallback } from '@icecreamqaq/shadcn/avatar'
import { SBubble, SBubbleContent } from '@icecreamqaq/shadcn/bubble'
import { SMessage, SMessageAvatar, SMessageContent, SMessageFooter, SMessageHeader } from '@icecreamqaq/shadcn/message'
</script>

<style scoped>
.message { width: min(100%, 22rem); }
</style>
