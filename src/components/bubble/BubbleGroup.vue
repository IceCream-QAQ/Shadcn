<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SBubbleGroup" })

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
    data-slot="bubble-group"
    :as="as"
    :as-child="asChild"
    :class="cn('sv:gap-2 sv:flex sv:min-w-0 sv:flex-col', props.class)"
  >
    <slot />
  </Primitive>
</template>
