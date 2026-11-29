<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STraceIcon" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="trace-icon"
    aria-hidden="true"
    :class="cn(`sv:size-4 sv:[&_svg:not([class*='size-'])]:size-4 sv:[[data-slot=trace-title]~&]:-ml-1 sv:flex sv:shrink-0 sv:items-center sv:justify-center sv:[&_svg]:pointer-events-none`, props.class)"
  >
    <slot />
  </span>
</template>
