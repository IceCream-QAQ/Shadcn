<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableHead" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <th
    data-sv-ui
    data-slot="table-head"
    :class="cn('sv:text-foreground sv:h-10 sv:px-2 sv:text-left sv:align-middle sv:font-medium sv:whitespace-nowrap sv:[&:has([role=checkbox])]:pr-0 sv:*:[[role=checkbox]]:translate-y-0.5', props.class)"
  >
    <slot />
  </th>
</template>
