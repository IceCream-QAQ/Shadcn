<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Primitive } from "reka-ui"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAttachmentTrigger" })

interface Props extends PrimitiveProps {
  class?: HTMLAttributes["class"]
}
const props = withDefaults(defineProps<Props>(), {
  as: "button",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="attachment-trigger"
    :as="as"
    :as-child="asChild"
    :class="cn('sv:absolute sv:inset-0 sv:z-10 sv:outline-none', props.class)"
  >
    <slot />
  </Primitive>
</template>
