<script setup lang="ts">
import type { NavigationMenuListProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NavigationMenuList, useForwardProps } from "reka-ui"

defineOptions({ name: "SNavigationMenuList" })

const props = defineProps<NavigationMenuListProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <NavigationMenuList
    data-sv-ui
    data-slot="navigation-menu-list"
    v-bind="forwardedProps"
    :class="
      cn(
        'sv:group sv:flex sv:flex-1 sv:list-none sv:items-center sv:justify-center sv:gap-1',
        props.class,
      )
    "
  >
    <slot />
  </NavigationMenuList>
</template>
