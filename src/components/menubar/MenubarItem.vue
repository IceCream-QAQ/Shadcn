<script setup lang="ts">
import type { MenubarItemEmits, MenubarItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  MenubarItem,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SMenubarItem" })

const props = defineProps<MenubarItemProps & {
  class?: HTMLAttributes["class"]
  inset?: boolean
  variant?: "default" | "destructive"
}>()

const emits = defineEmits<MenubarItemEmits>()

const delegatedProps = reactiveOmit(props, "class", "inset", "variant")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarItem
    data-sv-ui
    data-slot="menubar-item"
    :data-inset="inset ? '' : undefined"
    :data-variant="variant"
    v-bind="forwarded"
    :class="cn(
      `sv:focus:bg-accent sv:focus:text-accent-foreground sv:data-[variant=destructive]:text-destructive-foreground sv:data-[variant=destructive]:focus:bg-destructive/10 sv:dark:data-[variant=destructive]:focus:bg-destructive/40 sv:data-[variant=destructive]:focus:text-destructive-foreground sv:data-[variant=destructive]:*:[svg]:!text-destructive-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:data-[inset]:pl-8 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <slot />
  </MenubarItem>
</template>
