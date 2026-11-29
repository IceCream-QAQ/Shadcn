<script setup lang="ts">
import type { NumberFieldDecrementProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Minus } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NumberFieldDecrement, useForwardProps } from "reka-ui"

defineOptions({ name: "SNumberFieldDecrement" })

const props = defineProps<NumberFieldDecrementProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <NumberFieldDecrement data-sv-ui data-slot="decrement" v-bind="forwarded" :class="cn('sv:absolute sv:top-1/2 sv:-translate-y-1/2 sv:left-0 sv:p-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-20', props.class)">
    <slot>
      <Minus data-sv-ui class="sv:h-4 sv:w-4" />
    </slot>
  </NumberFieldDecrement>
</template>
