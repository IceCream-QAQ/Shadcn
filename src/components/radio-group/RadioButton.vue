<script setup lang="ts">
import { RadioGroupItem, injectRadioGroupRootContext, useForwardProps, type RadioGroupItemProps, type RadioGroupItemEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { isEqual } from "ohash"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { useChoiceButtonStyle } from "../toggle-group/segments.js"

defineOptions({ name: "SRadioButton" })
const props = defineProps<RadioGroupItemProps & { label?: DisplayAble; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<RadioGroupItemEmits>()
const forwarded = useForwardProps(reactiveOmit(props, "class", "label"))
const { classes, spacing } = useChoiceButtonStyle()
const group = injectRadioGroupRootContext()

function select(event: RadioGroupItemEmits["select"][0]) {
  emit("select", event)
  if (isEqual(group.modelValue?.value, props.value)) event.preventDefault()
}
</script>

<template>
  <RadioGroupItem v-slot="scope" v-bind="forwarded" @select="select" data-sv-ui data-slot="radio-button"
    data-sv-part="toggle-group-item" data-variant="outline" :data-spacing="spacing" :class="cn(classes, props.class)">
    <slot name="label" v-bind="scope" :value="value">
      <slot v-bind="scope" :value="value"><DisplayContent :value="label" /></slot>
    </slot>
  </RadioGroupItem>
</template>
