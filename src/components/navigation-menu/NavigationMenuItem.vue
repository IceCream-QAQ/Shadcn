<script setup lang="ts">
import type { NavigationMenuItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NavigationMenuItem } from "reka-ui"

defineOptions({ name: "SNavigationMenuItem" })

const props = defineProps<NavigationMenuItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <NavigationMenuItem
    data-sv-ui
    data-slot="navigation-menu-item"
    v-bind="delegatedProps"
    :class="cn('sv:relative', props.class)"
  >
    <slot />
  </NavigationMenuItem>
</template>
