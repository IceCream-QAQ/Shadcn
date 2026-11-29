<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarHeader" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-header"
    data-sidebar="header"
    :class="cn('sv:flex sv:flex-col sv:gap-2 sv:p-2', props.class)"
  >
    <slot />
  </div>
</template>
