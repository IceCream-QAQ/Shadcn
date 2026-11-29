<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SSidebarGroupLabel" })

const props = defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="sidebar-group-label"
    data-sidebar="group-label"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:text-sidebar-foreground/70 sv:ring-sidebar-ring sv:flex sv:h-8 sv:shrink-0 sv:items-center sv:rounded-md sv:px-2 sv:text-xs sv:font-medium sv:outline-hidden sv:transition-[margin,opacity] sv:duration-200 sv:ease-linear sv:focus-visible:ring-2 sv:[&>svg]:size-4 sv:[&>svg]:shrink-0',
      'sv:group-data-[collapsible=icon]:pointer-events-none sv:group-data-[collapsible=icon]:-mt-8 sv:group-data-[collapsible=icon]:select-none sv:group-data-[collapsible=icon]:opacity-0',
      props.class)"
  >
    <slot />
  </Primitive>
</template>
