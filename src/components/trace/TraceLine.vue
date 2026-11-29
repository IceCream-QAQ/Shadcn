<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STraceLine" })

const props = defineProps<{
  status?: "running" | "error" | "pending"
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="trace-line"
    :data-status="status"
    :class="cn(
      'sv:gap-2 sv:text-sm sv:flex sv:w-fit sv:max-w-full sv:min-w-0 sv:items-center sv:text-muted-foreground sv:transition-colors sv:in-[a,button]:cursor-pointer sv:in-[a:hover,button:hover]:text-foreground sv:data-[status=error]:text-destructive sv:data-[status=error]:in-[a:hover,button:hover]:text-destructive sv:data-[status=pending]:opacity-60 sv:data-[status=running]:*:data-[slot=trace-title]:shimmer',
      props.class,
    )"
  >
    <slot />
  </span>
</template>
