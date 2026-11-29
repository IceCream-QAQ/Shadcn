<script setup lang="ts">
import type { NavigationMenuIndicatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NavigationMenuIndicator, useForwardProps } from "reka-ui"

defineOptions({ name: "SNavigationMenuIndicator" })

const props = defineProps<NavigationMenuIndicatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <NavigationMenuIndicator
    data-sv-ui
    data-slot="navigation-menu-indicator"
    v-bind="forwardedProps"
    :class="cn('sv:data-[state=visible]:animate-in sv:data-[state=hidden]:animate-out sv:data-[state=hidden]:fade-out sv:data-[state=visible]:fade-in sv:top-full sv:z-[1] sv:flex sv:h-1.5 sv:items-end sv:justify-center sv:overflow-hidden', props.class)"
  >
    <div data-sv-ui class="sv:bg-border sv:relative sv:top-[60%] sv:h-2 sv:w-2 sv:rotate-45 sv:rounded-tl-sm sv:shadow-md" />
  </NavigationMenuIndicator>
</template>
