<script setup lang="ts">
import type { NavigationMenuTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronDown } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  NavigationMenuTrigger,
  useForwardProps,
} from "reka-ui"
import { navigationMenuTriggerStyle } from "./index.js"

defineOptions({ name: "SNavigationMenuTrigger" })

const props = defineProps<NavigationMenuTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <NavigationMenuTrigger
    data-sv-ui
    data-slot="navigation-menu-trigger"
    v-bind="forwardedProps"
    :class="cn(navigationMenuTriggerStyle(), 'sv:group sv:group-data-[orientation=vertical]/navigation-menu:w-full sv:group-data-[orientation=vertical]/navigation-menu:justify-between', props.class)"
  >
    <slot />
    <ChevronDown
      data-sv-ui
      class="sv:relative sv:top-px sv:ml-1 sv:size-3 sv:transition sv:duration-300 sv:group-data-[state=open]:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuTrigger>
</template>
