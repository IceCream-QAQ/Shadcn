<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SDrawerHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="drawer-header"
    :class="cn('sv:flex sv:flex-col sv:gap-1.5 sv:p-4', props.class)"
  >
    <slot />
  </div>
</template>
