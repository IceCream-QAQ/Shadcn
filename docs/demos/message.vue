<template>
  <s-message class="message" header="林舟">
    <template #avatar><s-avatar fallback="林" /></template>
    <s-bubble variant="secondary">我把评审意见整理好了。</s-bubble>
    <template #footer><time datetime="09:30">09:30</time></template>
  </s-message>
</template>

<script setup lang="ts">
import { SAvatar } from '@icecreamqaq/shadcn/avatar'
import { SBubble } from '@icecreamqaq/shadcn/bubble'
import { SMessage } from '@icecreamqaq/shadcn/message'
</script>

<style scoped>
.message { width: min(100%, 22rem); }
</style>
