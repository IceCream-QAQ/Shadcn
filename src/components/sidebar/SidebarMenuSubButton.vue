<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SSidebarMenuSubButton" })

const props = withDefaults(defineProps<PrimitiveProps & {
  size?: "sm" | "md"
  isActive?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  as: "a",
  size: "md",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="sidebar-menu-sub-button"
    data-sidebar="menu-sub-button"
    :as="as"
    :as-child="asChild"
    :data-size="size"
    :data-active="isActive"
    :class="cn(
      'sv:text-sidebar-foreground sv:ring-sidebar-ring sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground sv:active:bg-sidebar-accent sv:active:text-sidebar-accent-foreground sv:[&>svg]:text-sidebar-accent-foreground sv:flex sv:h-7 sv:min-w-0 sv:-translate-x-px sv:items-center sv:gap-2 sv:overflow-hidden sv:rounded-md sv:px-2 sv:outline-hidden sv:focus-visible:ring-2 sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:aria-disabled:pointer-events-none sv:aria-disabled:opacity-50 sv:[&>span:last-child]:truncate sv:[&>svg]:size-4 sv:[&>svg]:shrink-0',
      'sv:data-[active=true]:bg-sidebar-accent sv:data-[active=true]:text-sidebar-accent-foreground',
      size === 'sm' && 'sv:text-xs',
      size === 'md' && 'sv:text-sm',
      'sv:group-data-[collapsible=icon]:hidden',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
