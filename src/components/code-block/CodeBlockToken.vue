<script setup lang="ts">
import type { HighlightedToken } from "./highlighter.js"

defineOptions({ name: "SCodeBlockToken" })

defineProps<{
  token: HighlightedToken
}>()
</script>

<template>
  <span data-sv-ui :style="token.htmlStyle" class="sv:text-(--shiki-light) sv:dark:text-(--shiki-dark)">{{ token.content }}</span>
</template>
