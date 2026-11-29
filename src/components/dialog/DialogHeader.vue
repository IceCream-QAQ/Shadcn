<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SDialogHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="dialog-header"
    :class="cn('sv:flex sv:flex-col sv:gap-2 sv:text-center sv:sm:text-left', props.class)"
  >
    <slot />
  </div>
</template>
