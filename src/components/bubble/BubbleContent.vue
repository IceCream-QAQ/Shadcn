<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SBubbleContent" })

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
    data-slot="bubble-content"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:rounded-xl sv:border sv:border-transparent sv:px-3 sv:py-2 sv:text-sm sv:leading-relaxed sv:[button,a]:outline-none sv:[button,a]:focus-visible:border-ring sv:[button,a]:focus-visible:ring-3 sv:[button,a]:focus-visible:ring-ring/50 sv:group-data-[align=end]/bubble:self-end sv:w-fit sv:max-w-full sv:min-w-0 sv:overflow-hidden sv:wrap-break-word sv:[button]:text-left sv:[button,a]:transition-colors',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
