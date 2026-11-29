<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SMessageContent" })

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
    data-slot="message-content"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:gap-2.5 sv:group-data-[align=end]/message:*:data-slot:self-end sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:wrap-break-word',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
