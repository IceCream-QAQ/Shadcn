<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SMessageFooter" })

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
    data-slot="message-footer"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:text-xs sv:font-medium sv:text-muted-foreground sv:px-3 sv:group-has-data-[variant=ghost]/message:px-0 sv:flex sv:max-w-full sv:min-w-0 sv:items-center sv:group-data-[align=end]/message:justify-end',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
