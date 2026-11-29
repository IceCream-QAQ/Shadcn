<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-group"
    data-sidebar="group"
    :class="cn('sv:relative sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:p-2', props.class)"
  >
    <slot />
  </div>
</template>
