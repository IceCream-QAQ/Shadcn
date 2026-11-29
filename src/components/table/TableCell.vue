<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableCell" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <td
    data-sv-ui
    data-slot="table-cell"
    :class="
      cn(
        'sv:p-2 sv:align-middle sv:whitespace-nowrap sv:[&:has([role=checkbox])]:pr-0 sv:*:[[role=checkbox]]:translate-y-0.5',
        props.class,
      )
    "
  >
    <slot />
  </td>
</template>
