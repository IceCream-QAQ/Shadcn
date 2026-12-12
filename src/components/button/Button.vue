<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import { cloneVNode, h, mergeProps, useAttrs, type ButtonHTMLAttributes, type VNode } from "vue"
import type { ButtonVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { buttonVariants } from "./index.js"
import { slotNodes } from "../../lib/declaration-nodes.js"

defineOptions({ name: "SButton", inheritAttrs: false })

// Keep native listeners and attributes in $attrs while typing the public button.
interface Props extends PrimitiveProps, /* @vue-ignore */ ButtonHTMLAttributes {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  loading?: boolean
  disabled?: boolean
  class?: ButtonHTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
  disabled: undefined,
})
const attrs = useAttrs()
const slots = defineSlots<{ default?(): VNode[] }>()
function block(event: Event) {
  event.preventDefault()
  event.stopImmediatePropagation()
}
function blockKey(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === " ") block(event)
}
function disabledAttrs(type: unknown) {
  return {
    ...(type === "button" || type === "input" || (type != null && typeof type !== "string") ? { disabled: true } : {}),
    "aria-disabled": "true", ...(props.loading ? { "aria-busy": "true", "data-loading": "" } : {}),
  }
}
const Root = () => {
  const blocked = props.disabled || props.loading
  const intercept = blocked ? { onClickCapture: block, onAuxclickCapture: block, onKeydownCapture: blockKey, onKeyupCapture: blockKey } : {}
  const bindings = mergeProps({
    "data-sv-ui": "", "data-sv-part": "button", "data-slot": "button", "data-sv-class": props.class || undefined,
    "data-variant": props.variant, "data-size": props.size,
    class: cn(buttonVariants({ variant: props.variant, size: props.size }),
      (props.size === undefined || props.size === "default") && "sv:py-[calc(var(--sv-spacing)*var(--sv-button-padding-y-units,0))]",
      props.loading && "sv:cursor-wait sv:opacity-50 sv:before:size-4 sv:before:shrink-0 sv:before:rounded-full sv:before:border-2 sv:before:border-current sv:before:border-e-transparent sv:motion-safe:before:animate-spin sv:[&>svg]:hidden", props.class),
    ...intercept,
  }, attrs, blocked ? disabledAttrs(props.asChild ? undefined : props.as) : {})
  return h(Primitive, { ...bindings, as: props.as, asChild: props.asChild }, {
    default: () => {
      if (!props.asChild) return slots.default?.()
      const nodes = slotNodes(slots.default?.())
      // Reka gives the delegated child precedence. A child's disabled=false must still respect loading.
      if (blocked && nodes[0]) nodes[0] = cloneVNode(nodes[0], disabledAttrs(nodes[0].type))
      return nodes
    },
  })
}
</script>

<template>
  <Root />
</template>
