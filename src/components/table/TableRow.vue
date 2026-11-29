<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableRow" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tr
    data-sv-ui
    data-slot="table-row"
    :class="cn('sv:hover:bg-muted/50 sv:data-[state=selected]:bg-muted sv:border-b sv:transition-colors', props.class)"
  >
    <slot />
  </tr>
</template>
