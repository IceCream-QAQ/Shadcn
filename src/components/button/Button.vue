<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { buttonVariants } from "./index.js"

defineOptions({ name: "SButton" })

interface Props extends PrimitiveProps {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-sv-part="button"
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :class="cn(
      buttonVariants({ variant, size }),
      (size === undefined || size === 'default') && 'sv:py-[calc(var(--sv-spacing)*var(--sv-button-padding-y-units,0))]',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
