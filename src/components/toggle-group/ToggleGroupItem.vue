<script setup lang="ts">
import type { VariantProps } from "class-variance-authority"
import type { ToggleGroupItemProps, ToggleGroupRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ToggleGroupItem, useForwardProps } from "reka-ui"
import { inject } from "vue"
import type { toggleVariants } from "../toggle/index.js"
import { segmentItemClasses } from "./segments.js"

import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SToggleGroupItem" })

type ToggleGroupVariants = VariantProps<typeof toggleVariants> & {
  spacing?: number
  orientation?: ToggleGroupRootProps["orientation"]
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
      segmentItemClasses(context?.variant || variant, context?.size || size, context?.spacing, context?.orientation),
      props.class)"
  >
    <slot name="label" v-bind="slotProps" :value="value"><slot v-bind="slotProps"><DisplayContent :value="label" /></slot></slot>
  </ToggleGroupItem>
</template>
