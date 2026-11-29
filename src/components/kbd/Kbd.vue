<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SKbd" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <kbd
    data-sv-ui
    :class="cn(
      'sv:bg-muted sv:text-muted-foreground sv:pointer-events-none sv:inline-flex sv:h-5 sv:w-fit sv:min-w-5 sv:items-center sv:justify-center sv:gap-1 sv:rounded-sm sv:px-1 sv:font-sans sv:text-xs sv:font-medium sv:select-none',
      `sv:[&_svg:not([class*='size-'])]:size-3`,
      'sv:[[data-slot=tooltip-content]_&]:bg-background/20 sv:[[data-slot=tooltip-content]_&]:text-background sv:dark:[[data-slot=tooltip-content]_&]:bg-background/10',
      props.class,
    )"
  >
    <slot />
  </kbd>
</template>
