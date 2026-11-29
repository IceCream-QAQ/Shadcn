<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SEmptyHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="empty-header"
    :class="cn(
      'sv:flex sv:max-w-sm sv:flex-col sv:items-center sv:gap-2 sv:text-center',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
