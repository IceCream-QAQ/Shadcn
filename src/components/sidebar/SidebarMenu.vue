<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarMenu" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <ul
    data-sv-ui
    data-slot="sidebar-menu"
    data-sidebar="menu"
    :class="cn('sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:gap-1', props.class)"
  >
    <slot />
  </ul>
</template>
