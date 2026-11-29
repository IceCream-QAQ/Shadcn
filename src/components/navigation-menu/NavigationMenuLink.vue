<script setup lang="ts">
import type { NavigationMenuLinkEmits, NavigationMenuLinkProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  NavigationMenuLink,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SNavigationMenuLink" })

const props = defineProps<NavigationMenuLinkProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<NavigationMenuLinkEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <NavigationMenuLink
    data-sv-ui
    data-slot="navigation-menu-link"
    v-bind="forwarded"
    :class="cn(`sv:data-active:focus:bg-accent sv:data-active:hover:bg-accent sv:data-active:bg-accent/50 sv:data-active:text-accent-foreground sv:hover:bg-accent sv:hover:text-accent-foreground sv:focus:bg-accent sv:focus:text-accent-foreground sv:ring-ring/10 sv:dark:ring-ring/20 sv:dark:outline-ring/40 sv:outline-ring/50 sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:flex sv:flex-col sv:gap-1 sv:rounded-sm sv:p-2 sv:text-sm sv:transition-[color,box-shadow] sv:focus-visible:ring-4 sv:focus-visible:outline-1 sv:[&_svg:not([class*='size-'])]:size-4`, props.class)"
  >
    <slot />
  </NavigationMenuLink>
</template>
