<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemContent" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="item-content"
    :class="cn('sv:flex sv:flex-1 sv:flex-col sv:gap-1 sv:[&+[data-slot=item-content]]:flex-none', props.class)"
  >
    <slot />
  </div>
</template>
