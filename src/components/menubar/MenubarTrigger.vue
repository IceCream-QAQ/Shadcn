<script setup lang="ts">
import type { MenubarTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { MenubarTrigger, useForwardProps } from "reka-ui"

defineOptions({ name: "SMenubarTrigger" })

const props = defineProps<MenubarTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <MenubarTrigger
    data-sv-ui
    data-slot="menubar-trigger"
    v-bind="forwardedProps"
    :class="
      cn(
        'sv:focus:bg-accent sv:focus:text-accent-foreground sv:data-[state=open]:bg-accent sv:data-[state=open]:text-accent-foreground sv:flex sv:items-center sv:rounded-sm sv:px-2 sv:py-1 sv:text-sm sv:font-medium sv:outline-hidden sv:select-none',
        props.class,
      )
    "
  >
    <slot />
  </MenubarTrigger>
</template>
