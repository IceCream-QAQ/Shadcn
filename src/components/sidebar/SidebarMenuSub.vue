<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarMenuSub" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <ul
    data-sv-ui
    data-slot="sidebar-menu-sub"
    data-sidebar="menu-badge"
    :class="cn(
      'sv:border-sidebar-border sv:mx-3.5 sv:flex sv:min-w-0 sv:translate-x-px sv:flex-col sv:gap-1 sv:border-l sv:px-2.5 sv:py-0.5',
      'sv:group-data-[collapsible=icon]:hidden',
      props.class,
    )"
  >
    <slot />
  </ul>
</template>
