<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonGroupVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SButtonGroupText" })

interface Props extends PrimitiveProps {
  class?: HTMLAttributes["class"]
  orientation?: ButtonGroupVariants["orientation"]
}

const props = withDefaults(defineProps<Props>(), {
  as: "div",
})
</script>

<template>
  <Primitive
    data-sv-ui
    role="group"
    :data-orientation="props.orientation"
    :as="as"
    :as-child="asChild"
    :class="cn(`sv:bg-muted sv:flex sv:items-center sv:gap-2 sv:rounded-md sv:border sv:px-4 sv:text-sm sv:font-medium sv:shadow-xs sv:[&_svg]:pointer-events-none sv:[&_svg:not([class*='size-'])]:size-4`, props.class)"
  >
    <slot />
  </Primitive>
</template>
