<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCodeBlockHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block-header"
    :class="cn('sv:gap-2 sv:px-3 sv:pt-3 sv:text-muted-foreground sv:group-data-[variant=destructive]/code-block:text-destructive sv:group-data-[size=sm]/code-block:px-2.5 sv:group-data-[size=sm]/code-block:pt-2.5 sv:flex sv:min-w-0 sv:shrink-0 sv:items-center sv:*:has-[>[data-slot=code-block-title]]:min-w-0', props.class)"
  >
    <slot />
  </div>
</template>
