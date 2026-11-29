<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="item-title"
    :class="cn('sv:flex sv:w-fit sv:items-center sv:gap-2 sv:text-sm sv:leading-snug sv:font-medium', props.class)"
  >
    <slot />
  </div>
</template>
