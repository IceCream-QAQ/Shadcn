<script setup lang="ts">
import type { ContextMenuSubTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ContextMenuSubTrigger,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SContextMenuSubTrigger" })

const props = defineProps<ContextMenuSubTriggerProps & { class?: HTMLAttributes["class"], inset?: boolean }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ContextMenuSubTrigger
    data-sv-ui
    data-slot="context-menu-sub-trigger"
    :data-inset="inset ? '' : undefined"
    v-bind="forwardedProps"
    :class="cn(
      `sv:focus:bg-accent sv:focus:text-accent-foreground sv:data-[state=open]:bg-accent sv:data-[state=open]:text-accent-foreground sv:flex sv:cursor-default sv:items-center sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-hidden sv:select-none sv:data-[inset]:pl-8 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <slot />
    <ChevronRight data-sv-ui class="sv:ml-auto" />
  </ContextMenuSubTrigger>
</template>
