<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SEmptyTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="empty-title"
    :class="cn('sv:text-lg sv:font-medium sv:tracking-tight', props.class)"
  >
    <slot />
  </div>
</template>
