<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SEmptyContent" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="empty-content"
    :class="cn(
      'sv:flex sv:w-full sv:min-w-0 sv:max-w-sm sv:flex-col sv:items-center sv:gap-4 sv:text-balance sv:text-sm',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
