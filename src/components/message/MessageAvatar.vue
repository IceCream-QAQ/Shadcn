<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SMessageAvatar" })

interface Props extends PrimitiveProps {
  class?: HTMLAttributes["class"]
}
const props = withDefaults(defineProps<Props>(), {
  as: "div",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="message-avatar"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:min-h-8 sv:min-w-8 sv:group-has-data-[slot=message-footer]/message:-translate-y-8 sv:flex sv:w-fit sv:shrink-0 sv:items-center sv:justify-center sv:self-end sv:overflow-hidden sv:rounded-full sv:bg-muted',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
