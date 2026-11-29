<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableFooter" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tfoot
    data-sv-ui
    data-slot="table-footer"
    :class="cn('sv:bg-muted/50 sv:border-t sv:font-medium sv:[&>tr]:last:border-b-0', props.class)"
  >
    <slot />
  </tfoot>
</template>
