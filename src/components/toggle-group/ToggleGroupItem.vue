<script setup lang="ts">
import type { VariantProps } from "class-variance-authority"
import type { ToggleGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ToggleGroupItem, useForwardProps } from "reka-ui"
import { inject } from "vue"
import { toggleVariants } from "../toggle/index.js"

import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SToggleGroupItem" })

type ToggleGroupVariants = VariantProps<typeof toggleVariants> & {
  spacing?: number
}

const props = defineProps<ToggleGroupItemProps & {
  class?: HTMLAttributes["class"]
  label?: DisplayAble
  variant?: ToggleGroupVariants["variant"]
  size?: ToggleGroupVariants["size"]
}>()

const context = inject<ToggleGroupVariants>("toggleGroup")

const delegatedProps = reactiveOmit(props, "class", "size", "variant", "label")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ToggleGroupItem
    data-sv-ui
    v-slot="slotProps"
    data-slot="toggle-group-item"
    :data-variant="context?.variant || variant"
    :data-size="context?.size || size"
    :data-spacing="context?.spacing"
    v-bind="forwardedProps"
    :class="cn(
      toggleVariants({
        variant: context?.variant || variant,
        size: context?.size || size,
      }),
      'sv:w-auto sv:min-w-0 sv:shrink-0 sv:px-3 sv:focus:z-10 sv:focus-visible:z-10',
      'sv:data-[spacing=0]:rounded-none sv:data-[spacing=0]:shadow-none sv:data-[spacing=0]:first:rounded-l-md sv:data-[spacing=0]:last:rounded-r-md sv:data-[spacing=0]:data-[variant=outline]:border-l-0 sv:data-[spacing=0]:data-[variant=outline]:first:border-l',
      props.class)"
  >
    <slot name="label" v-bind="slotProps" :value="value"><slot v-bind="slotProps"><DisplayContent :value="label" /></slot></slot>
  </ToggleGroupItem>
</template>
