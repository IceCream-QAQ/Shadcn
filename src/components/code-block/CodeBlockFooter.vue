<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCodeBlockFooter" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block-footer"
    :class="cn('sv:gap-2 sv:px-3 sv:pb-3 sv:text-muted-foreground sv:group-data-[size=sm]/code-block:px-2.5 sv:group-data-[size=sm]/code-block:pb-2.5 sv:flex sv:min-w-0 sv:shrink-0 sv:items-center', props.class)"
  >
    <slot />
  </div>
</template>
