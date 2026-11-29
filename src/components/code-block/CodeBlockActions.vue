<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCodeBlockActions" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block-actions"
    :class="cn(
      'sv:-my-1 sv:-me-1.5 sv:gap-1 sv:[[data-slot=code-block]>&]:m-0 sv:[[data-slot=code-block]>&]:top-2 sv:[[data-slot=code-block]>&]:end-2 sv:group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 sv:group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 sv:[[data-slot=code-block]>&]:*:[button]:bg-background sv:[[data-slot=code-block]>&]:*:[button]:ring-1 sv:[[data-slot=code-block]>&]:*:[button]:ring-foreground/10 sv:ms-auto sv:flex sv:shrink-0 sv:items-center sv:[[data-slot=code-block]>&]:absolute sv:[[data-slot=code-block]>&]:z-10 sv:[[data-slot=code-block]>&]:opacity-0 sv:[[data-slot=code-block]>&]:transition-opacity sv:[[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 sv:[[data-slot=code-block]>&]:group-hover/code-block:opacity-100 sv:[[data-slot=code-block]>&]:pointer-coarse:opacity-100',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
