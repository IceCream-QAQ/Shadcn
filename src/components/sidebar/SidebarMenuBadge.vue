<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarMenuBadge" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-menu-badge"
    data-sidebar="menu-badge"
    :class="cn(
      'sv:text-sidebar-foreground sv:pointer-events-none sv:absolute sv:right-1 sv:flex sv:h-5 sv:min-w-5 sv:items-center sv:justify-center sv:rounded-md sv:px-1 sv:text-xs sv:font-medium sv:tabular-nums sv:select-none',
      'sv:peer-hover/menu-button:text-sidebar-accent-foreground sv:peer-data-[active=true]/menu-button:text-sidebar-accent-foreground',
      'sv:peer-data-[size=sm]/menu-button:top-1',
      'sv:peer-data-[size=default]/menu-button:top-1.5',
      'sv:peer-data-[size=lg]/menu-button:top-2.5',
      'sv:group-data-[collapsible=icon]:hidden',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
