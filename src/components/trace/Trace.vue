<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STrace" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="trace"
    :class="cn(
      'sv:gap-2 sv:*:has-[>[data-slot=trace-line]]:rounded-md sv:*:has-[>[data-slot=trace-line]]:focus-visible:ring-3 sv:*:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/50 sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:*:has-[>[data-slot=trace-line]]:flex sv:*:has-[>[data-slot=trace-line]]:w-fit sv:*:has-[>[data-slot=trace-line]]:max-w-full sv:*:has-[>[data-slot=trace-line]]:min-w-0 sv:*:has-[>[data-slot=trace-line]]:text-left sv:*:has-[>[data-slot=trace-line]]:outline-none',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
