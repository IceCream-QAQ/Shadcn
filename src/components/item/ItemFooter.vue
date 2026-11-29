<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemFooter" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="item-footer"
    :class="cn('sv:flex sv:basis-full sv:items-center sv:justify-between sv:gap-2', props.class)"
  >
    <slot />
  </div>
</template>
