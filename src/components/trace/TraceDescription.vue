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
    :class="cn('sv:min-w-0 sv:text-muted-foreground sv:tabular-nums sv:wrap-break-word', props.class)"
  >
    <slot />
  </span>
</template>
