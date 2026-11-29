<script setup lang="ts">
import type { MenubarRadioItemEmits, MenubarRadioItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Circle } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  MenubarItemIndicator,
  MenubarRadioItem,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SMenubarRadioItem" })

const props = defineProps<MenubarRadioItemProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<MenubarRadioItemEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarRadioItem
    data-sv-ui
    data-slot="menubar-radio-item"
    v-bind="forwarded"
    :class="cn(
      `sv:focus:bg-accent sv:focus:text-accent-foreground sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-xs sv:py-1.5 sv:pr-2 sv:pl-8 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <span data-sv-ui class="sv:pointer-events-none sv:absolute sv:left-2 sv:flex sv:size-3.5 sv:items-center sv:justify-center">
      <MenubarItemIndicator>
        <slot name="indicator-icon">
          <Circle data-sv-ui class="sv:size-2 sv:fill-current" />
        </slot>
      </MenubarItemIndicator>
    </span>
    <slot />
  </MenubarRadioItem>
</template>
