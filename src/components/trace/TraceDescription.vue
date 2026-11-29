<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STraceDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="trace-description"
    :class="cn('sv:shrink-0 sv:text-muted-foreground/70 sv:tabular-nums', props.class)"
  >
    <slot />
  </span>
</template>
