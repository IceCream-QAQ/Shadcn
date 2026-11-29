<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STraceTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="trace-title"
    :class="cn('sv:min-w-0 sv:truncate sv:motion-reduce:shimmer-none', props.class)"
  >
    <slot />
  </span>
</template>
