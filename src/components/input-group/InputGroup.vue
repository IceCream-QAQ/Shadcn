<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SInputGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="input-group"
    role="group"
    :class="cn(
      'sv:group/input-group sv:border-input sv:dark:bg-input/30 sv:relative sv:flex sv:w-full sv:items-center sv:rounded-md sv:border sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none',
      'sv:h-9 sv:min-w-0 sv:has-[>textarea]:h-auto',

      // Variants based on alignment.
      'sv:has-[>[data-align=inline-start]]:[&>input]:pl-2',
      'sv:has-[>[data-align=inline-end]]:[&>input]:pr-2',
      'sv:has-[>[data-align=block-start]]:h-auto sv:has-[>[data-align=block-start]]:flex-col sv:has-[>[data-align=block-start]]:[&>input]:pb-3',
      'sv:has-[>[data-align=block-end]]:h-auto sv:has-[>[data-align=block-end]]:flex-col sv:has-[>[data-align=block-end]]:[&>input]:pt-3',

      // Focus state.
      'sv:has-[[data-slot=input-group-control]:focus-visible]:border-ring sv:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 sv:has-[[data-slot=input-group-control]:focus-visible]:ring-3',

      // Error state.
      'sv:has-[[data-slot][aria-invalid=true]]:ring-destructive/20 sv:has-[[data-slot][aria-invalid=true]]:border-destructive sv:dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40',

      props.class,
    )"
  >
    <slot />
  </div>
</template>
