<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useSidebar } from "./utils.js"

defineOptions({ name: "SSidebarRail" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const { toggleSidebar } = useSidebar()
</script>

<template>
  <button
    data-sv-ui
    data-sidebar="rail"
    data-slot="sidebar-rail"
    aria-label="Toggle Sidebar"
    :tabindex="-1"
    title="Toggle Sidebar"
    :class="cn(
      'sv:hover:after:bg-sidebar-border sv:absolute sv:inset-y-0 sv:z-20 sv:hidden sv:w-4 sv:-translate-x-1/2 sv:transition-all sv:ease-linear sv:group-data-[side=left]:-right-4 sv:group-data-[side=right]:left-0 sv:after:absolute sv:after:inset-y-0 sv:after:left-1/2 sv:after:w-0.5 sv:sm:flex',
      'sv:in-data-[side=left]:cursor-w-resize sv:in-data-[side=right]:cursor-e-resize',
      'sv:[[data-side=left][data-state=collapsed]_&]:cursor-e-resize sv:[[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
      'sv:hover:group-data-[collapsible=offcanvas]:bg-sidebar sv:group-data-[collapsible=offcanvas]:translate-x-0 sv:group-data-[collapsible=offcanvas]:after:left-full',
      'sv:[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
      'sv:[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
      props.class,
    )"
    @click="toggleSidebar"
  >
    <slot />
  </button>
</template>
