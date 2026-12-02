<script setup lang="ts">
import type { NavigationMenuContentEmits, NavigationMenuContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  NavigationMenuContent,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SNavigationMenuContent" })

const props = defineProps<NavigationMenuContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<NavigationMenuContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <NavigationMenuContent
    data-sv-ui
    data-slot="navigation-menu-content"
    v-bind="forwarded"
    :class="cn(
      'sv:data-[motion^=from-]:animate-in sv:data-[motion^=to-]:animate-out sv:data-[motion^=from-]:fade-in sv:data-[motion^=to-]:fade-out sv:data-[motion=from-end]:slide-in-from-right-52 sv:data-[motion=from-start]:slide-in-from-left-52 sv:data-[motion=to-end]:slide-out-to-right-52 sv:data-[motion=to-start]:slide-out-to-left-52 sv:top-0 sv:start-0 sv:w-full sv:p-2 sv:pr-2.5 sv:md:absolute sv:md:w-auto',
      'sv:group-data-[viewport=false]/navigation-menu:bg-popover sv:group-data-[viewport=false]/navigation-menu:text-popover-foreground sv:group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in sv:group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out sv:group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 sv:group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 sv:group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 sv:group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 sv:group-data-[viewport=false]/navigation-menu:top-full sv:group-data-[viewport=false]/navigation-menu:mt-1.5 sv:group-data-[viewport=false]/navigation-menu:overflow-hidden sv:group-data-[viewport=false]/navigation-menu:rounded-md sv:group-data-[viewport=false]/navigation-menu:border sv:group-data-[viewport=false]/navigation-menu:shadow sv:group-data-[viewport=false]/navigation-menu:duration-200 sv:**:data-[slot=navigation-menu-link]:focus:ring-0 sv:**:data-[slot=navigation-menu-link]:focus:outline-none',
      'sv:group-data-[viewport=false]/navigation-menu:absolute sv:group-data-[viewport=false]/navigation-menu:w-max sv:group-data-[viewport=false]/navigation-menu:data-[orientation=vertical]:top-0 sv:group-data-[viewport=false]/navigation-menu:data-[orientation=vertical]:start-full sv:group-data-[viewport=false]/navigation-menu:data-[orientation=vertical]:mt-0 sv:group-data-[viewport=false]/navigation-menu:data-[orientation=vertical]:ms-1.5',
      props.class,
    )"
  >
    <slot />
  </NavigationMenuContent>
</template>
