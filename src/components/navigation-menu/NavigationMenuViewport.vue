<script setup lang="ts">
import type { NavigationMenuViewportProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  NavigationMenuViewport,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SNavigationMenuViewport" })

const props = defineProps<NavigationMenuViewportProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <div data-sv-ui class="sv:absolute sv:top-full sv:start-0 sv:isolate sv:z-50 sv:flex sv:justify-center sv:group-data-[orientation=vertical]/navigation-menu:top-0 sv:group-data-[orientation=vertical]/navigation-menu:start-full">
    <NavigationMenuViewport
      data-sv-ui
      data-slot="navigation-menu-viewport"
      v-bind="forwardedProps"
      :class="
        cn(
          'sv:origin-top sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-90 sv:relative sv:mt-1.5 sv:h-(--reka-navigation-menu-viewport-height) sv:w-full sv:overflow-hidden sv:rounded-md sv:border sv:shadow sv:md:w-(--reka-navigation-menu-viewport-width) sv:left-(--reka-navigation-menu-viewport-left)',
          'sv:data-[orientation=vertical]:left-0 sv:data-[orientation=vertical]:top-(--reka-navigation-menu-viewport-top) sv:data-[orientation=vertical]:mt-0 sv:data-[orientation=vertical]:ms-1.5',
          props.class,
        )
      "
    />
  </div>
</template>
