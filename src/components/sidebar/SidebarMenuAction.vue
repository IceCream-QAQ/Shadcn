<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SSidebarMenuAction" })

const props = withDefaults(defineProps<PrimitiveProps & {
  showOnHover?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  as: "button",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="sidebar-menu-action"
    data-sidebar="menu-action"
    :class="cn(
      'sv:text-sidebar-foreground sv:ring-sidebar-ring sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground sv:peer-hover/menu-button:text-sidebar-accent-foreground sv:absolute sv:top-1.5 sv:right-1 sv:flex sv:aspect-square sv:w-5 sv:items-center sv:justify-center sv:rounded-md sv:p-0 sv:outline-hidden sv:transition-transform sv:focus-visible:ring-2 sv:[&>svg]:size-4 sv:[&>svg]:shrink-0',
      'sv:after:absolute sv:after:-inset-2 sv:md:after:hidden',
      'sv:peer-data-[size=sm]/menu-button:top-1',
      'sv:peer-data-[size=default]/menu-button:top-1.5',
      'sv:peer-data-[size=lg]/menu-button:top-2.5',
      'sv:group-data-[collapsible=icon]:hidden',
      showOnHover
        && 'sv:peer-data-[active=true]/menu-button:text-sidebar-accent-foreground sv:group-focus-within/menu-item:opacity-100 sv:group-hover/menu-item:opacity-100 sv:data-[state=open]:opacity-100 sv:md:opacity-0',
      props.class,
    )"
    :as="as"
    :as-child="asChild"
  >
    <slot />
  </Primitive>
</template>
