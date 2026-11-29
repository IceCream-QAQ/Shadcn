<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableCaption" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <caption
    data-sv-ui
    data-slot="table-caption"
    :class="cn('sv:text-muted-foreground sv:mt-4 sv:text-sm', props.class)"
  >
    <slot />
  </caption>
</template>
