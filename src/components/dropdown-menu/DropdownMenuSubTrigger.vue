<script setup lang="ts">
import type { DropdownMenuSubTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DropdownMenuSubTrigger,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SDropdownMenuSubTrigger" })

const props = defineProps<DropdownMenuSubTriggerProps & { class?: HTMLAttributes["class"], inset?: boolean }>()

const delegatedProps = reactiveOmit(props, "class", "inset")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DropdownMenuSubTrigger
    data-sv-ui
    data-slot="dropdown-menu-sub-trigger"
    v-bind="forwardedProps"
    :data-inset="inset ? '' : undefined"
    :class="cn(
      `sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-hidden sv:select-none sv:focus:bg-accent sv:focus:text-accent-foreground sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:data-[inset]:pl-8 sv:data-[variant=destructive]:text-destructive sv:data-[variant=destructive]:focus:bg-destructive/10 sv:data-[variant=destructive]:focus:text-destructive sv:dark:data-[variant=destructive]:focus:bg-destructive/20 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4 sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:data-[variant=destructive]:*:[svg]:text-destructive!`,
      props.class,
    )"
  >
    <slot />
    <ChevronRight data-sv-ui class="sv:ml-auto sv:size-4" />
  </DropdownMenuSubTrigger>
</template>
