<script setup lang="ts">
import type { NumberFieldRootEmits, NumberFieldRootProps } from "reka-ui"
import type { HTMLAttributes, InputHTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NumberFieldRoot, useForwardPropsEmits } from "reka-ui"
import NumberFieldContent from "./NumberFieldContent.vue"
import NumberFieldDecrement from "./NumberFieldDecrement.vue"
import NumberFieldInput from "./NumberFieldInput.vue"
import NumberFieldIncrement from "./NumberFieldIncrement.vue"
import { inputAttributes } from "../../lib/input-attributes.js"

defineOptions({ name: "SNumberField", inheritAttrs: false })

const props = defineProps<NumberFieldRootProps & { class?: HTMLAttributes["class"]; inputProps?: InputHTMLAttributes }>()
const emits = defineEmits<NumberFieldRootEmits>()

const delegatedProps = reactiveOmit(props, "class", "inputProps")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <NumberFieldRoot data-sv-ui v-slot="slotProps" v-bind="{ ...forwarded, ...($slots.default ? $attrs : inputAttributes($attrs, 'group')) }" :class="cn('sv:grid sv:gap-1.5', props.class)">
    <slot v-bind="slotProps">
      <NumberFieldContent>
        <NumberFieldDecrement>
          <template v-if="$slots.decrement" #default><slot name="decrement" v-bind="slotProps" /></template>
        </NumberFieldDecrement>
        <NumberFieldInput v-bind="inputAttributes($attrs, 'control', inputProps)" />
        <NumberFieldIncrement>
          <template v-if="$slots.increment" #default><slot name="increment" v-bind="slotProps" /></template>
        </NumberFieldIncrement>
      </NumberFieldContent>
    </slot>
  </NumberFieldRoot>
</template>
