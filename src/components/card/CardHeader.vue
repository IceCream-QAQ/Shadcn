<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCardHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="card-header"
    :class="cn('sv:@container/sv-card-header sv:grid sv:auto-rows-min sv:grid-rows-[auto_auto] sv:items-start sv:gap-1.5 sv:px-6 sv:has-data-[slot=card-action]:grid-cols-[1fr_auto] sv:with-border-b:pb-6', props.class)"
  >
    <slot />
  </div>
</template>
