<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SInputGroupText" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    :class="cn(
      `sv:text-muted-foreground sv:flex sv:items-center sv:gap-2 sv:text-sm sv:[&_svg]:pointer-events-none sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <slot />
  </span>
</template>
