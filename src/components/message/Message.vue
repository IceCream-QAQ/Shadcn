<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SMessage" })

interface Props extends PrimitiveProps {
  class?: HTMLAttributes["class"]
  align?: "start" | "end"
}
const props = withDefaults(defineProps<Props>(), {
  align: "start",
  as: "div",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="message"
    :data-align="align"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:text-sm sv:gap-2 sv:group/message sv:relative sv:flex sv:w-full sv:min-w-0 sv:data-[align=end]:flex-row-reverse',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
