<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useId } from "reka-ui"
import { computed } from "vue"
import { Skeleton } from "../skeleton/index.js"

defineOptions({ name: "SSidebarMenuSkeleton" })

const props = defineProps<{
  showIcon?: boolean
  class?: HTMLAttributes["class"]
}>()

// Derive the width from a stable id so server and client render the same value
const id = useId()
const width = computed(() => {
  let hash = 0
  for (const char of id)
    hash = Math.imul(hash, 31) + char.charCodeAt(0)
  hash = Math.imul(hash ^ (hash >>> 16), 0x45D9F3B)
  hash ^= hash >>> 16
  return `${((hash >>> 0) % 40) + 50}%`
})
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-menu-skeleton"
    data-sidebar="menu-skeleton"
    :class="cn('sv:flex sv:h-8 sv:items-center sv:gap-2 sv:rounded-md sv:px-2', props.class)"
  >
    <Skeleton
      data-sv-ui
      v-if="showIcon"
      class="sv:size-4 sv:rounded-md"
      data-sidebar="menu-skeleton-icon"
    />

    <Skeleton
      data-sv-ui
      class="sv:h-4 sv:max-w-(--sv-skeleton-width) sv:flex-1"
      data-sidebar="menu-skeleton-text"
      :style="{ '--sv-skeleton-width': width }"
    />
  </div>
</template>
