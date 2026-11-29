<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAlertTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="alert-title"
    :class="cn('sv:col-start-2 sv:line-clamp-1 sv:min-h-4 sv:font-medium sv:tracking-tight', props.class)"
  >
    <slot />
  </div>
</template>
