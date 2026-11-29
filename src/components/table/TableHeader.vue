<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <thead
    data-sv-ui
    data-slot="table-header"
    :class="cn('sv:[&_tr]:border-b', props.class)"
  >
    <slot />
  </thead>
</template>
