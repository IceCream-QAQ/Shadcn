<script setup lang="ts">
import type { NumberFieldIncrementProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Plus } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NumberFieldIncrement, useForwardProps } from "reka-ui"

defineOptions({ name: "SNumberFieldIncrement" })

const props = defineProps<NumberFieldIncrementProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <NumberFieldIncrement data-sv-ui data-slot="increment" v-bind="forwarded" :class="cn('sv:absolute sv:top-1/2 sv:-translate-y-1/2 sv:right-0 sv:disabled:cursor-not-allowed sv:disabled:opacity-20 sv:p-3', props.class)">
    <slot>
      <Plus data-sv-ui class="sv:h-4 sv:w-4" />
    </slot>
  </NumberFieldIncrement>
</template>
