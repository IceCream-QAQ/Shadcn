<script setup lang="ts">
import type { MenubarSubTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { MenubarSubTrigger, useForwardProps } from "reka-ui"

defineOptions({ name: "SMenubarSubTrigger" })

const props = defineProps<MenubarSubTriggerProps & { class?: HTMLAttributes["class"], inset?: boolean }>()

const delegatedProps = reactiveOmit(props, "class", "inset")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <MenubarSubTrigger
    data-sv-ui
    data-slot="menubar-sub-trigger"
    :data-inset="inset ? '' : undefined"
    v-bind="forwardedProps"
    :class="cn(
      'sv:focus:bg-accent sv:focus:text-accent-foreground sv:data-[state=open]:bg-accent sv:data-[state=open]:text-accent-foreground sv:flex sv:cursor-default sv:items-center sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-none sv:select-none sv:data-[inset]:pl-8',
      props.class,
    )"
  >
    <slot />
    <ChevronRight data-sv-ui class="sv:ml-auto sv:size-4" />
  </MenubarSubTrigger>
</template>
