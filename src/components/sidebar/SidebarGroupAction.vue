<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SSidebarGroupAction" })

const props = defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="sidebar-group-action"
    data-sidebar="group-action"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:text-sidebar-foreground sv:ring-sidebar-ring sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground sv:absolute sv:top-3.5 sv:right-3 sv:flex sv:aspect-square sv:w-5 sv:items-center sv:justify-center sv:rounded-md sv:p-0 sv:outline-hidden sv:transition-transform sv:focus-visible:ring-2 sv:[&>svg]:size-4 sv:[&>svg]:shrink-0',
      'sv:after:absolute sv:after:-inset-2 sv:md:after:hidden',
      'sv:group-data-[collapsible=icon]:hidden',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
