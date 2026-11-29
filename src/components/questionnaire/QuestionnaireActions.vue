<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SQuestionnaireActions" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>(), {
  as: "div",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="questionnaire-actions"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(
      'sv:gap-2 sv:sm:min-h-9 sv:grid sv:min-h-11 sv:w-full sv:grid-cols-[minmax(0,1fr)_auto_auto] sv:items-center',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
