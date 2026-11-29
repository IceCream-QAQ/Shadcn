<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCodeBlockTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block-title"
    :class="cn(`sv:font-sans sv:text-sm sv:font-medium sv:text-foreground sv:group-data-[variant=destructive]/code-block:text-destructive sv:*:[svg]:me-1.5 sv:[&_svg:not([class*='size-'])]:size-3.5 sv:group-data-[size=sm]/code-block:text-xs sv:min-w-0 sv:truncate sv:[&_svg]:pointer-events-none sv:[&_svg]:inline-block sv:[&_svg]:align-middle`, props.class)"
  >
    <slot />
  </div>
</template>
